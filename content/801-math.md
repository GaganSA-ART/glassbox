@@ proof-direct
say: A direct proof starts from what you are allowed to assume and reaches the claim through steps that each follow from the one before.
mixup: Checking many examples is not a proof, however many you check. A proof covers every case at once, because each step is justified by a definition or an earlier result, not by a pattern.
real: Appel and Haken announced a proof of the four colour theorem in 1976, using a computer to check about 1,900 configurations. Many mathematicians doubted a proof nobody could read through by hand. In 2005 Georges Gonthier checked a full argument inside the Coq proof assistant, so that every step was verified by software.

## 1
Suppose a friend says, "Add any two even numbers and you always get an even number." You try 4 + 6 = 10, then 12 + 30 = 42, then a hundred more. Every one works. Are you sure?

You could still be unlucky. Maybe the claim fails for some enormous pair you never tried. A different kind of check is possible. An even number is one you can split into two equal piles with nothing left over. Put two such numbers side by side: each splits evenly, so together they split evenly too. That argument did not look at any particular numbers. It works for 4 and 6, and for a billion and a billion and two, and for pairs nobody has ever written down.

That is a **direct proof**: begin with what you are allowed to assume (here, what "even" means), and move forward one safe step at a time until you arrive at the claim. Each step must be something you can point to and say, "this follows because...". If every step is safe, the claim cannot be false.

?? Why is a direct proof stronger than checking a hundred examples?
- Because a hundred is more than most people can check by hand.
- *Because its steps cover every case at once, not only the ones you tried.
- Because examples are always misleading.
- Because proofs are written in more formal language.
>> A proof argues from definitions and earlier results, so it holds for all cases, including ones nobody has tested.

## 2
A **direct proof** of a statement "if P, then Q" assumes P and derives Q through a finite chain of steps. Each step is either an assumption, a definition, an axiom, or something already proved, or it follows from earlier lines by a rule of logical reasoning. The last line is the claim.

**What it is not.**

- It is not a list of examples. Examples can suggest a claim and can refute one (see [[counterexample]]), but they cannot establish a statement about infinitely many cases.
- It is not the same as a clear explanation. A proof can be correct and dull, or vivid and wrong. What matters is whether every step is justified.
- It is not the only kind of proof. Other styles assume the opposite of the claim and reach an absurdity ([[reductio]]), or climb a ladder of cases ([[math-induction]]). The direct proof is the plainest: forward from the assumptions to the goal.

**Why it matters.** Every maths degree, and many school courses, train this skill. Geometry proofs from [[euclid-axioms]] are chains of direct steps. The same skill is used outside maths whenever someone must show that a program, a protocol or a design cannot fail.

**How to think about it.** An expert treats a proof as a path through a map of facts. Definitions are the starting towns. Each earlier result is a road already built. The job is to find a route to the claim, and then to write it so that a reader can check every road. The kind of reasoning involved is deduction: if the starting facts are true, the conclusion must be true ([[deduction-induction]]). Spotting a pattern from examples is a different activity, useful for finding a claim but never for finishing the job. Proofs are also what [[formal-systems]] make mechanical, and what [[proof-assistants]] check by machine.

?? Which of these is a direct proof that the sum of two even numbers is even?
- Checking that 2+2, 4+6 and 10+10 are all even.
- *Writing the numbers as 2a and 2b, and noting that 2a + 2b = 2(a + b).
- Assuming the sum is odd and finding a contradiction.
- Noting that most sums of even numbers seem to be even.
>> Using the definition of even and algebra gives a chain of justified steps that works for every pair.

## 3
**Worked example.** Claim: if $n$ is an odd whole number, then $n^2 - 1$ is divisible by 8.

Start from what we may assume. An odd number can be written $n = 2k + 1$ for some whole number $k$ (that is what "odd" means).

1. Square it: $n^2 = (2k+1)^2 = 4k^2 + 4k + 1$.
2. Subtract 1: $n^2 - 1 = 4k^2 + 4k = 4k(k+1)$.
3. Look at $k(k+1)$. It is a product of two consecutive whole numbers, so one of them is even. Therefore $k(k+1) = 2m$ for some whole number $m$.
4. Substitute: $n^2 - 1 = 4 \cdot 2m = 8m$.

So $n^2 - 1$ is a multiple of 8. Each line follows from the line before by algebra or by a stated fact, and nowhere did we pick a particular $n$.

Test it with numbers, to see the proof agree with reality: $n = 3$ gives $8$, which is $8 \times 1$. $n = 5$ gives $24 = 8 \times 3$. $n = 7$ gives $48 = 8 \times 6$. $n = 9$ gives $80 = 8 \times 10$. The proof says all of these must work, and so must $n = 100001$.

**Why examples alone mislead.** Look at the formula $n^2 + n + 41$. For $n = 0, 1, 2, \dots, 39$ it gives a prime number every time (41, 43, 47, 53, and so on). Forty successes feels like a law. Yet at $n = 40$ the value is $1681 = 41 \times 41$, which is not prime. A proof would never have let that slip through, and a pile of checks did. The formula is often credited to Euler.

**A good habit.** Write down, in separate lines, what you assume and what you want. Then work from the assumption forwards, and from the goal backwards on scrap paper, until the two meet. Write the final version forwards only.

?? In the proof above, which fact is used in step 3?
- Every odd number is a multiple of 8.
- *Of any two consecutive whole numbers, one is even.
- The square of an even number is even.
- 8 is a power of 2.
>> That one of $k$ and $k+1$ is even gives the extra factor of 2 needed to turn 4 into 8.

## 4
**Under the hood (specialist).** In logic a direct proof is a finite sequence of formulas, each an axiom, a hypothesis, or obtained from earlier lines by an inference rule such as modus ponens (from $P$ and $P \to Q$, infer $Q$). To prove $P \to Q$ directly you assume $P$ as a hypothesis, derive $Q$, and then discharge the hypothesis. This is the introduction rule for implication in natural deduction, which Gerhard Gentzen set out in 1934 and 1935.

**What "checked" means.** Whether a given sequence of lines is a proof is a mechanical question: look at each line and see whether it matches an allowed rule. Finding a proof is not mechanical in general, and for rich enough systems there is no procedure that decides which statements are provable. That is a consequence of Church's and Turing's work in 1936 and of Gödel's incompleteness theorems of 1931 (for consistent, effectively axiomatised systems that contain enough arithmetic, some true statements cannot be proved). See [[formal-systems]].

**Proofs as programs.** The Curry-Howard correspondence matches a proof of $P \to Q$ with a function that turns any proof of $P$ into a proof of $Q$. Systems such as Lean, Coq (now also called Rocq) and Isabelle use this. In Lean 4 a tiny direct proof looks like this:

```lean
theorem add_comm_example (a b : Nat) : a + b = b + a :=
  Nat.add_comm a b
```

The kernel of the system accepts the theorem only if the term has the stated type. The whole checking step is small and trusted; everything else, including search tactics, can be buggy without making a false theorem pass.

**Typical failure modes of human proofs.**

| Failure | What goes wrong |
|---|---|
| Hidden assumption | A step uses a property the hypotheses do not give (for example, dividing by a quantity that might be zero). |
| Proving the converse | You show $Q \to P$ and believe you showed $P \to Q$. |
| Circular argument | The claim, or something equivalent, is used on the way to proving it. |
| Case gap | A "for all" argument covers most cases and skips an awkward one. |

Practitioners debug by testing each step on a small example, then trying to break the step with a counterexample ([[counterexample]]).

**Where AI meets it.** Machines meet direct proof in two ways. First, proof assistants verify proofs line by line, and large libraries such as Lean's mathlib hold hundreds of thousands of checked statements. Second, programs that search for proofs ([[theorem-proving]]) use language models to propose the next step or lemma, with the checker acting as an honest referee: a wrong step is rejected, however confident the model sounded. The analogy to ordinary language-model text is loose. A model writing a proof in plain English can slip in an unjustified step with a fluent sentence; only the formal checker turns a plausible-looking argument into a guaranteed one.

?? In a proof assistant, why can a buggy proof-search tactic not make a false theorem pass?
- Because the tactic is always tested on thousands of examples first.
- *Because a small trusted kernel rechecks the final proof term against the rules.
- Because the assistant refuses to accept any proof over ten lines.
- Because tactics are written by mathematicians.
>> Search can be wrong, but the kernel only accepts a complete chain that matches the rules.

## 5
**Open problems.** Proofs are now sometimes so long that no person can read them in full. The Kepler conjecture on packing spheres was claimed proved by Thomas Hales in 1998 with heavy computer work; referees said they were about 99 per cent sure, so Hales led the Flyspeck project, which produced a formal proof, announced as complete in 2014. In 2020 Peter Scholze challenged formal-proof people to verify a technical result in his work; a Lean community led by Johan Commelin finished it in 2022.

**Landmarks.**

- Appel and Haken (1976) proved the four colour theorem with computer help, which raised the question of whether a proof no human can survey counts as one. Gonthier's 2005 Coq verification settled much of the worry by making the checking itself small and trusted.
- Gentzen (1934 and 1935) gave natural deduction and the sequent calculus, which describe how direct proofs are built from small rules, and which are the ancestors of modern proof assistants.
- Gödel (1931) showed limits on what any fixed formal system can prove, so no single mechanical proof method can cover all of arithmetic.

**Where it is heading.** Work now asks how far machines can help write proofs that people then trust. In July 2024 Google DeepMind reported that AlphaProof and AlphaGeometry 2, together, solved four of the six problems at that year's International Mathematical Olympiad (AlphaProof three, AlphaGeometry 2 the geometry problem), scoring 28 of 42 points, a silver medal standard. AlphaProof's proofs were written in Lean and checked by it, though people first translated the problems into formal language. Research continues on translating informal maths into formal statements (autoformalisation), on whether machine-found proofs can be turned into explanations people learn from, and on building libraries large enough that a model can reuse earlier results as lemmas. See [[proof-assistants]] and [[theorem-proving]].

**Still unknown.** There is no agreed answer on what makes a proof "understood" as opposed to merely verified. Nor is it clear how much of everyday research mathematics can be formalised at reasonable cost. The checking is solved in principle; the human side, deciding what is worth proving and why a proof explains something, is not.

?? What did formal verification of the four colour theorem in Coq add to the 1976 computer-assisted proof?
- It shortened the proof to a page.
- It proved a different theorem.
- *It made the checking of every step trusted and mechanical, answering doubts about unreadable code.
- It showed that computers cannot be trusted in maths.
>> A small trusted kernel verified the whole argument, so belief no longer depended on human reading alone.

@@ counterexample
say: To show a general claim is false you only need one case where it fails, and checking cases that work does not prove it true unless you have checked every case.
mixup: Many confirming examples never prove a claim about all cases, but a single genuine counterexample disproves it. The counterexample must satisfy every condition of the claim and still break the conclusion.
real: Euler conjectured in 1769 that you need at least n whole numbers raised to the power n to add up to another such power. In 1966 L. J. Lander and T. R. Parkin found by computer that 27^5 + 84^5 + 110^5 + 133^5 = 144^5, four fifth powers adding to a fifth power. In 1988 Noam Elkies found a counterexample for fourth powers.

## 1
A friend says, "All swans are white." You have seen a hundred white swans, and so has everyone you know. Do you now know the claim is true?

No. And then, one day, a traveller comes home from Australia with a black swan. The claim is dead. It did not matter that you had seen a hundred white ones, or a million. One black swan beats them all.

This lopsidedness is the heart of the idea. A claim about **every** case can be killed by a single case where it fails, and it can only be proved by covering every case, which examples alone almost never do. Finding the one case that breaks a claim is called finding a **counterexample**.

Detectives, test engineers and security researchers all live by this. They do not try to show things work; they hunt for the one situation where they do not.

?? You have checked 10,000 cases of a claim about all whole numbers and it held each time. What do you know?
- The claim is true.
- The claim is almost certainly true for every number.
- *Only that it holds in those cases; the claim is still unproved.
- The claim is false.
>> Finitely many successes say nothing about the infinitely many cases not checked.

## 2
A **counterexample** to a statement of the form "for every $x$ with property $A$, property $B$ holds" is a single $x$ that has property $A$ but not $B$. One is enough to show the statement false.

**Rules for a good counterexample.**

- It must meet all the conditions of the claim. If the claim is about odd numbers, a counterexample that is even is not one.
- It must really fail the conclusion, and you should check by hand, not by feel.
- It disproves the claim as stated, but not necessarily a repaired version. If "every prime is odd" fails at 2, the repaired claim "every prime above 2 is odd" may still be true.

**What it is not.** A counterexample is not the same as an exception that the claim never covered. And a pile of confirming examples is not a proof ([[proof-direct]]). The asymmetry between the two is a feature of logic: it comes from the difference between reasoning from the general to the particular and from the particular to the general ([[deduction-induction]]). Deduction can carry certainty; going from examples to "always" cannot.

**Where you meet it.** Mathematics students use counterexamples constantly to show that a plausible-sounding statement needs more conditions. Test engineers hunt for the input that crashes a program. Security researchers look for the one message that breaks a protocol. In machine learning, the same hunt produces [[adversarial-examples]]: tiny changes to an image that make a model confidently misclassify it, which refute the hope that "the model is right on everything that looks like a cat".

**How to think about it.** Experts treat conjectures as targets for attack. Before spending days trying to prove something, they spend an hour trying to break it, starting with the smallest, strangest or most extreme cases: zero, one, negative numbers, empty sets, repeated values. A failed attack also teaches: it shows why the claim holds, which is the beginning of a proof.

?? Claim: "If $n$ is prime, then $n$ is odd." Which counterexample works?
- 9
- *2
- 15
- 4
>> 2 is prime and even, so it satisfies the condition and breaks the conclusion; 9 and 15 are odd and 4 is not prime.

## 3
**Worked example 1: a pattern that fails.** Consider $f(n) = n^2 + n + 41$. Try the first values.

| n | f(n) | prime? |
|---|---|---|
| 0 | 41 | yes |
| 1 | 43 | yes |
| 2 | 47 | yes |
| 3 | 53 | yes |
| 10 | 151 | yes |
| 39 | 1601 | yes |
| 40 | 1681 | no, it equals 41 × 41 |

The claim "$f(n)$ is prime for every whole number $n \geq 0$" is true for 40 values in a row, yet $n = 40$ breaks it. Why was 40 the first failure? The reason is visible once you factor: $f(40) = 40 \cdot 40 + 40 + 41 = 40 \cdot 41 + 41 = 41 \cdot 41$. Whenever $n$ is a multiple of 41 or one less than a multiple of 41, the value $f(n)$ is divisible by 41 and is bigger than 41, so it cannot be prime. The first such $n$ above 0 is 40.

**Worked example 2: Fermat's guess.** Fermat noticed that $2^{2^k} + 1$ is prime for $k = 0, 1, 2, 3, 4$, giving 3, 5, 17, 257, 65537, and suspected all such numbers are prime. In 1732 Euler found that the next one, $2^{32} + 1 = 4294967297$, equals $641 \times 6700417$. One factorisation ends the matter.

**Worked example 3: a claim you can refute with a short search.** Claim: "If $n$ is odd and greater than 1, then $n^2 + 2$ is prime." Try $n = 3$: 11, prime. $n = 5$: 27, which is $3 \times 9$. Counterexample found at the second try.

**Strategy for finding counterexamples.**

1. Rewrite the claim as "for all $x$ with $A$, $B$".
2. List small and extreme cases that satisfy $A$.
3. Test each against $B$.
4. If nothing breaks it after a thorough search, look for why it might be true. That is often the first line of a proof.

?? Why is $n = 40$ a counterexample to "$n^2+n+41$ is always prime" while the first 40 successes are not a proof?
- Because 40 is a large number.
- Because 41 is prime.
- *Because $n = 40$ gives $41 \times 41$, a composite number, and a claim about all $n$ fails if any one $n$ fails.
- Because successes count against the claim.
>> The value 1681 is composite, so the universal claim is false whatever happened for smaller values.

## 4
**Under the hood (specialist).** Logically, "for all $x$, $A(x) \Rightarrow B(x)$" is negated by "there exists $x$ with $A(x)$ and not $B(x)$". A counterexample is a witness to that existential statement. Because the witness can be verified by finite computation in many settings, counterexamples are certificates: cheap to check even if hard to find. In complexity terms, finding a counterexample to a statement about a finite domain is a search problem, and checking one is much easier.

**Searching by machine.**

- **Exhaustive search** over a bounded domain: fine for small integers or small graphs.
- **Random testing**: generate inputs at random and check the property. Tools such as QuickCheck (Haskell, Claessen and Hughes, 2000) and Hypothesis in Python do this and also shrink a failing input to a smaller one.
- **Fuzzing**: feed programs mutated inputs and watch for crashes.
- **SAT and SMT solvers**: translate the claim and its negation into logic and ask a solver for a satisfying assignment; a model of the negation is a counterexample. Model checkers use this for hardware and protocols.
- **Local search or optimisation**: treat "how badly does the claim fail" as a score and climb it. Researchers have used this kind of search on conjectures in graph theory.

A tiny Hypothesis test:

```python
from hypothesis import given, strategies as st

def is_prime(n):
    return n > 1 and all(n % d for d in range(2, int(n**0.5) + 1))

@given(st.integers(min_value=0, max_value=1000))
def test_euler_poly(n):
    assert is_prime(n*n + n + 41)     # fails, and Hypothesis reports n = 40
```

**Limits.** No search proves a claim true unless the domain is finite and fully covered. A counterexample can also be astronomically large: some claims about numbers fail first at values no direct search would reach. Failing to find one is evidence only.

**Where AI meets it.** [[adversarial-examples]] are counterexamples to the belief that a model's answer is stable under small input changes, found by gradient-based search against the model, and [[adversarial-training]] feeds them back into training. The match is exact in logic: one input that breaks a stability claim refutes it. The match is loose in what follows. A model is judged on how often it fails on realistic inputs, so a single counterexample shows the claim "always correct" is false but says little about average accuracy. See also [[testing]] for the engineering side.

?? Which statement about counterexamples and computers is correct?
- A thorough random search that finds nothing proves the claim.
- Counterexamples can only be found by people.
- *A found counterexample is easy to verify, even when finding it was hard.
- Counterexamples to number claims are always small.
>> Verification is a finite check, while search may be long, and failing to find one proves nothing.

## 5
**Open problems.** Many famous conjectures survive huge searches without a counterexample, and that is not a proof. The Collatz problem (apply "halve if even, otherwise triple and add one") has been checked for every start up to enormous bounds, and still nobody can prove it always reaches 1, or exhibit a start that does not.

**Landmarks.**

- Euler's sum-of-powers conjecture (1769) stood for almost two centuries until Lander and Parkin (1966) found a fifth-power counterexample and Elkies (1988) found one for fourth powers: $2682440^4 + 15365639^4 + 18796760^4 = 20615673^4$.
- Claessen and Hughes (2000) introduced QuickCheck, which made property-based testing a normal practice: state a property, let the machine look for the input that breaks it.
- Szegedy and colleagues (2013), and Goodfellow, Shlens and Szegedy (2014), showed that small, deliberately chosen changes to an image can make a neural network misclassify it, and that such examples are easy to find. This turned counterexample hunting into a field of its own.

**Where it is heading.** Automated search for counterexamples is used to find bugs in programs and models, and it may help catch false claims before long proofs are attempted. Groups have used learned search and reinforcement learning to propose counterexamples to conjectures in combinatorics, and language models are being tested as suggesters of cases to try. A false lemma discovered early saves months. Related work in [[proof-assistants]] and [[theorem-proving]] aims to have machines try to refute each lemma before trying to prove it.

**Still unknown.** For which conjectures does no counterexample exist even though none has been found, and which are secretly false with a counterexample beyond reach? There is no general way to tell. For models, it is also unknown how to bound the set of failures rather than sample some: certified-safety guarantees exist for small networks but not for the largest systems.

?? What did Lander and Parkin's 1966 computer search show?
- That Euler's sum-of-powers conjecture was true for fifth powers.
- *That Euler's conjecture was false, by exhibiting four fifth powers whose sum is a fifth power.
- That Fermat's last theorem was false.
- That computers cannot find counterexamples.
>> Their one case, $27^5 + 84^5 + 110^5 + 133^5 = 144^5$, refuted the conjecture.

@@ math-induction
say: To prove something for every whole number, show it works for the first, then show that if it works for one number it works for the next.
mixup: Mathematical induction is not the everyday habit of guessing from examples, which proves nothing. It is a rigorous deductive method: the two steps together do cover every whole number.
real: In 1889 Giuseppe Peano published axioms for the whole numbers, and induction is one of them. Richard Dedekind had given a related treatment in 1888. The axiom says that any property that holds for the first number, and passes from each number to the next, holds for all of them.

## 1
Picture an endless row of dominoes standing on end. You want to know that every domino will fall.

You do not need to check them one by one, which would never end. You only need two facts. First, the first domino gets knocked over. Second, the dominoes are spaced so that **whenever one falls, it knocks over the next**. Put those together: the first falls, so the second falls, so the third falls, and so on down the line, with no gaps.

That is **proof by induction**. The first fact is called the base case, and the second is the step. Together they cover infinitely many cases using only two checks.

The method is about whole numbers (1, 2, 3, ...) because they come in a line, each with a next one. And it is strict reasoning, not a hopeful guess: once the two facts are proved, every domino must fall.

?? What are the two parts of a proof by induction?
- A guess and a test.
- *A base case for the first number, and a step showing that if it holds for one number it holds for the next.
- Two examples chosen at random.
- A proof for even numbers and a proof for odd numbers.
>> The base case starts the chain and the step passes truth along it, so all whole numbers are reached.

## 2
**Proof by induction** shows that a statement $P(n)$ holds for every whole number $n \geq n_0$ (often $n_0 = 0$ or $1$) in two stages.

1. **Base case.** Prove $P(n_0)$.
2. **Inductive step.** Prove that for any $k \geq n_0$, if $P(k)$ is true then $P(k+1)$ is true. The assumption $P(k)$ is called the **inductive hypothesis**.

When both are proved, $P(n)$ holds for all $n \geq n_0$.

**Why it works.** Take any number you like, say 1,000,000. $P(n_0)$ is true by the base case. Then the step gives $P(n_0 + 1)$, then $P(n_0 + 2)$, and after finitely many applications $P(1000000)$. Every whole number is reached after some finite number of steps. This reflects what whole numbers are: they are what you get by starting at the beginning and adding one repeatedly.

**What it is not.**

- It is not "inductive reasoning" in the everyday sense of generalising from examples. That is the problem discussed under [[problem-of-induction]]. Mathematical induction is a form of deduction ([[deduction-induction]]).
- It is not circular. In the step you assume $P(k)$ only for an arbitrary $k$, not for all numbers, and you use it to get $P(k+1)$.
- It does not work without the base case. A step alone proves nothing, as the domino picture shows: if the first domino never falls, spacing does not matter.

**Where you meet it.** Students use it for formulas about sums, divisibility and sequences. Programmers meet the same shape every day in loops and recursion: a recursive function handles a base case, and trusts the call on a smaller input for the rest ([[recursion-language]]). Formulas for [[recurrence-relations]] are usually checked by induction.

**How to think about it.** An expert sees induction as a recipe for building a direct proof ([[proof-direct]]) of unbounded length from a fixed template. The hard part is almost always choosing a good statement $P(n)$, since the inductive hypothesis has to be strong enough to help you reach $P(k+1)$.

?? What happens if you prove the inductive step but not the base case?
- The proof is still complete.
- The statement is false.
- *Nothing follows; the chain never starts.
- It proves the statement for even numbers.
>> The step only passes truth along, so without a true first case there is nothing to pass.

## 3
**Worked example 1: sum of the first $n$ whole numbers.** Claim: $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$ for every $n \geq 1$.

**Base case ($n = 1$).** Left side: 1. Right side: $\frac{1 \cdot 2}{2} = 1$. They agree.

**Step.** Assume the formula holds for $n = k$:
$$1 + 2 + \dots + k = \frac{k(k+1)}{2}.$$
Add $k+1$ to both sides:
$$1 + 2 + \dots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}.$$
That is the formula with $n = k+1$. Done.

Sanity check by numbers: for $n = 4$, $1+2+3+4 = 10$ and $\frac{4 \cdot 5}{2} = 10$.

**Worked example 2: divisibility.** Claim: $8^n - 1$ is divisible by 7 for every $n \geq 1$.

Base case: $8^1 - 1 = 7$. Step: assume $8^k - 1 = 7m$. Then
$$8^{k+1} - 1 = 8 \cdot 8^k - 1 = 8(8^k - 1) + 8 - 1 = 8 \cdot 7m + 7 = 7(8m + 1).$$
So $8^{k+1} - 1$ is divisible by 7. Check: $8^2 - 1 = 63 = 7 \times 9$, and $8^5 - 1 = 32767 = 7 \times 4681$.

**A flawed induction to learn from.** "All horses have the same colour." Base case: one horse, trivially true. Step: take $k+1$ horses; remove one and the remaining $k$ share a colour; put it back and remove a different one, the remaining $k$ again share a colour; the two groups overlap, so all $k+1$ are the same. The step quietly fails when $k = 1$: two horses give two groups of one horse, and these groups do not overlap. A step must work for every $k$ from the base case onwards, including the first.

**Checklist.**

1. State $P(n)$ exactly.
2. Verify the base case with real numbers.
3. Write the inductive hypothesis, then find where it is used in the algebra.
4. Check the step for the smallest $k$ as well as general $k$.

?? In the horse "proof", where does the argument break?
- The base case of one horse is false.
- *The step fails going from one horse to two, because the two groups do not overlap.
- Horses are not whole numbers.
- The inductive hypothesis was never used.
>> The overlap needed to link the two groups of $k$ horses does not exist when $k = 1$.

## 4
**Under the hood (specialist).** Induction on the whole numbers is equivalent to the well-ordering principle: every non-empty set of whole numbers has a least element. To see one direction, suppose $P(n)$ fails for some $n$; the set of failing $n$ has a least element $m$; if $m$ is above the base then $P(m-1)$ holds but $P(m)$ fails, contradicting the step. In Peano arithmetic, induction is an axiom scheme: one axiom for each formula $P$.

**Variants.**

- **Strong induction.** Assume $P(j)$ for all $j < k$ (not only $j = k$) to prove $P(k)$. It is equivalent in power to ordinary induction, and is the natural tool for statements like "every whole number above 1 is a product of primes".
- **Structural induction.** Prove properties of lists, trees or expressions by handling each way of building them: the empty case, and the case built from smaller parts. This is how programs and languages are reasoned about.
- **Transfinite induction.** Extends to well-ordered sets beyond the whole numbers, used in set theory and in proofs of termination.

**Recursion and induction are twins.** This function sums a list, and its correctness is proved by induction on the length:

```python
def total(xs):
    if not xs:          # base case: the empty list
        return 0
    return xs[0] + total(xs[1:])   # step: trust total on the shorter list
```

Claim: `total(xs)` equals the sum of the items. Base: the empty list gives 0. Step: if `total` is right for lists of length $k$, then for a list of length $k+1$ it returns the first item plus the correct sum of the rest. A loop invariant is the same argument in another form: it is true before the loop (base) and preserved by each pass (step).

**Choosing the hypothesis.** Often the statement you want is too weak to carry the step, and you must prove a stronger one. To prove $\frac{1}{1^2} + \dots + \frac{1}{n^2} < 2$ by induction, the step fails, because the hypothesis only says the sum so far is below 2. The stronger claim that the sum is at most $2 - \frac{1}{n}$ goes through, because $\frac{1}{(k+1)^2} \leq \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$. The stronger statement then gives the original as a consequence. This "strengthen the invariant" move is the hard creative part, and it is where proof tools struggle.

**Failure modes.** Missing base case; a step that is valid only for large $k$ (as in the horses); circularity, where the hypothesis already assumes the thing proved; and applying the hypothesis to a number that is not smaller.

**Where AI meets it.** Automated provers need to guess the induction hypothesis, and that search is what [[theorem-proving]] systems and [[proof-assistants]] such as Lean and Coq spend effort on. Older systems such as the Boyer-Moore prover (in the 1970s) automated simple cases; learned models now suggest hypotheses and lemmas. The tie to programming is real rather than loose: proving a recursive function correct is induction, and verification tools do this. The tie to neural networks is looser: a network is not proved correct by induction, although some work treats repeated layers or recurrent steps with similar invariants.

?? Why is strengthening the statement sometimes needed in an induction proof?
- Because weaker statements are false.
- Because the base case becomes easier.
- *Because the inductive hypothesis must be strong enough to deliver the next case.
- Because proofs by induction need exactly two lines.
>> A statement that is too weak gives a hypothesis that does not imply the next case, even if it is true.

## 5
**Open problems.** Finding the right inductive invariant automatically is undecidable in general for programs, since it is bound up with deciding what programs do. Practical tools handle many cases, but the hard ones are still done by people. Related questions are how to make machines discover lemmas that reuse earlier results, and how to learn which generalisation of a goal will make the induction go through.

**Landmarks.**

- Dedekind (1888) and Peano (1889) gave the whole numbers an axiomatic basis in which induction is explicit, so that the method became part of the definition of the numbers rather than a trick.
- Gentzen (1936) proved the consistency of Peano arithmetic using induction up to a very large countable ordinal called $\varepsilon_0$, showing exactly how much more than ordinary induction is needed for that task. That is part of why Gödel's limits do not make arithmetic hopeless, just not self-certifying.
- Boyer and Moore (1970s) built an automatic prover that found many inductive proofs about programs; it led to the ACL2 system, which is still used in industry to verify hardware.

**Where it is heading.** Researchers are working on proof tools that find the right induction hypothesis automatically, which is still a hard step for machines and often for people too. Ideas include learning from large libraries of formal proofs, calling a language model to propose generalisations that a checker then tests, and combining search with counterexample finders ([[counterexample]]) to reject bad hypotheses early. For software, tools infer loop invariants with a mix of logic and learning.

**Still unknown.** There is no general method for inventing the hypothesis, and probably cannot be one. Whether learned systems will go beyond routine cases to the creative strengthening step that human mathematicians treat as the heart of a proof remains an open question, and so is how to judge when a machine's induction is something people can read and trust.

?? What did Gentzen's 1936 result show about arithmetic?
- That arithmetic is inconsistent.
- That induction is unnecessary.
- *That Peano arithmetic is consistent, provable using induction up to $\varepsilon_0$, beyond what the system itself proves.
- That all true statements about numbers can be proved.
>> It gave a consistency proof that goes outside the system, consistent with Gödel's limits.

@@ sets-basics
say: A set is a collection of distinct things, and much of mathematics, from numbers to functions, can be built from sets and the ways they overlap.
mixup: A set is not a list. Order does not matter and repeats do not count, so {1, 2, 2, 3} and {3, 1, 2} are the same set. Also, a subset is not a smaller element: it is a collection whose members all belong to the bigger one.
real: In 1901 Bertrand Russell pointed out that allowing "the set of all sets that do not contain themselves" leads to a contradiction. Ernst Zermelo published a carefully limited list of set-building rules in 1908, later extended by Abraham Fraenkel and others into the system called ZFC, which remains the usual foundation of mathematics.

## 1
Think of a box of coloured pencils. The box holds a certain collection: this red one, that blue one, those three greens. If you ask "is the yellow pencil in the box?", there is always a clear yes or no. If you take some pencils out and put them in a tin, the tin holds a smaller collection, all of whose pencils were in the box to begin with.

That is nearly all there is to a **set**: a collection of things, where for any thing you can say whether it is in or out. Things in a set are its **members**. It does not matter in what order you lay them out, and having two identical pencils does not make the collection "more" in the sense that matters, because a set just records which things are in.

A smaller collection taken from a bigger one is a **subset**. The tin is a subset of the box. Everything else in this part of mathematics, from comparing groups of people to defining numbers, grows out of in/out questions like these.

?? Which of these is true of the set {a, b, c}?
- It is different from the set {c, b, a}.
- It has four members if you count one twice.
- *It is the same set as {c, b, a}.
- It cannot have a subset.
>> A set is defined only by its members, so the order of listing does not matter.

## 2
A **set** is a collection of distinct objects, called **members** or **elements**. We write $x \in A$ for "$x$ is a member of $A$". Two sets are equal exactly when they have the same members.

**Key notions.**

- **Subset.** $A \subseteq B$ means every member of $A$ is a member of $B$. Every set is a subset of itself, and the **empty set** $\varnothing$ (no members) is a subset of every set.
- **Union** $A \cup B$: in $A$ or $B$ (or both). **Intersection** $A \cap B$: in both. **Difference** $A \setminus B$: in $A$ but not $B$. **Complement**: everything in the chosen universe not in $A$.
- **Set-builder notation** $\{x : x \text{ is even}\}$ describes a set by a rule.

**Why mathematics starts here.** Numbers, functions, shapes and probabilities can all be described using sets. A [[function]] can be defined as a set of input-output pairs. An event in [[probability]] is a set of outcomes. Counting is counting the members of sets ([[permutations-combinations]]), and comparing infinite sizes is done by pairing off members ([[cardinality]]). Structures such as [[groups]] and spaces in [[topology-intro]] are sets with extra rules.

**Where you meet it.** Databases, spreadsheet filters and search engines all treat data as sets: "customers in London AND who bought last month" is an intersection ([[sql|SQL]], [[databases]]). School maths introduces Venn diagrams, which are pictures of unions and intersections.

**What it is not.** A set is not a list (no order, no repeats), not a number, and not a property in itself, though properties describe sets. Mixing up "member of" and "subset of" is the most common slip: $2 \in \{1, 2, 3\}$, but $\{2\} \subseteq \{1, 2, 3\}$.

**How to think about it.** An expert thinks of sets as the plainest possible container: all that matters is membership. Because the container carries so little, anything built from it is easy to check. Defining a new object as "a set with extra rules" is the most common move in modern maths.

?? Which statement is correct for $A = \{1, 2, 3\}$?
- $\{2\} \in A$
- *$\{2\} \subseteq A$
- $2 \subseteq A$
- $\{1, 2\} = \{1, 2, 3\}$
>> The set {2} has all its members in $A$, so it is a subset; 2 itself is a member, not a subset.

## 3
**Worked example: two overlapping sets.** Take the universe $U = \{1, 2, \dots, 10\}$. Let $A$ be the even numbers and $B$ the multiples of 3.

- $A = \{2, 4, 6, 8, 10\}$, with $|A| = 5$ members.
- $B = \{3, 6, 9\}$, with $|B| = 3$.
- Intersection: $A \cap B = \{6\}$, so $|A \cap B| = 1$.
- Union: $A \cup B = \{2, 3, 4, 6, 8, 9, 10\}$, which has 7 members.
- Difference: $A \setminus B = \{2, 4, 8, 10\}$.
- Complement of $A$ in $U$: $\{1, 3, 5, 7, 9\}$.

**Inclusion and exclusion.** If you simply add the sizes, $5 + 3 = 8$, you count 6 twice. Subtract the overlap: $|A \cup B| = |A| + |B| - |A \cap B| = 5 + 3 - 1 = 7$. This matches the direct list.

**De Morgan's laws.** The complement of a union is the intersection of the complements: $(A \cup B)^c = A^c \cap B^c$. Check: $A \cup B$ has 7 members, so its complement in $U$ is $\{1, 5, 7\}$. And $A^c = \{1,3,5,7,9\}$, $B^c = \{1,2,4,5,7,8,10\}$, whose intersection is $\{1, 5, 7\}$. They agree. In database terms: "not (A or B)" equals "(not A) and (not B)".

**Counting subsets.** The set $\{a, b, c\}$ has these subsets: $\varnothing$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a,b\}$, $\{a,c\}$, $\{b,c\}$, $\{a,b,c\}$. That is $8 = 2^3$. For each member you choose in or out, giving $2 \times 2 \times 2$ choices. For a set with $n$ members there are $2^n$ subsets, and the collection of all of them is the **power set**.

**Numbers from nothing.** One standard construction (due to von Neumann) builds the whole numbers from the empty set alone: $0 = \varnothing$, $1 = \{0\}$, $2 = \{0, 1\}$, $3 = \{0, 1, 2\}$, and so on. Then "$m < n$" just means $m \in n$. It sounds like a trick, and it shows how little is needed.

?? In the example, why is $|A \cup B| = 7$ and not 8?
- Because the number 6 is not in $U$.
- *Because 6 is in both sets, and a set counts each member once.
- Because union removes even numbers.
- Because $B$ has only three members.
>> Adding the sizes counts the overlap twice, so one copy of $A \cap B$ is subtracted.

## 4
**Under the hood (specialist).** The usual foundation is ZFC: Zermelo-Fraenkel set theory with the axiom of choice. Its axioms say, in outline, that sets with the same members are equal (extensionality); that there is an empty set; that you can form pairs, unions and power sets; that a set can be cut down by a property (separation, which replaces unrestricted comprehension); that there is an infinite set; that images of sets under definable functions are sets (replacement); that sets are well-founded (foundation); and, for the last axiom, that any collection of non-empty sets has a choice function (choice).

**Why the restrictions.** Naive comprehension says any property defines a set. Russell's property "$x \notin x$" gives $R = \{x : x \notin x\}$, and then $R \in R$ if and only if $R \notin R$, a contradiction. ZFC avoids it by only allowing you to separate a subset from a set you already have.

**Everything is a set.** An ordered pair can be coded as $(a, b) = \{\{a\}, \{a, b\}\}$ (Kuratowski, 1921). A function is a set of pairs, a relation is a set of pairs, a real number can be a set of rationals (a Dedekind cut). That is why [[function]] and [[completeness-reals]] can be stated in the language of sets.

**Independence results.** Some natural questions cannot be settled by ZFC if it is consistent. Gödel (1940) showed the continuum hypothesis (no size strictly between that of the whole numbers and that of the reals) cannot be disproved from ZFC, and Cohen (1963) showed it cannot be proved. Such results are limits of the axioms, not gaps in cleverness. See [[cardinality]].

**Computing with sets.** Python's `set` type implements membership, union (`|`), intersection (`&`) and difference (`-`) with hash tables, so membership tests take constant time on average:

```python
A = {2, 4, 6, 8, 10}
B = {3, 6, 9}
print(A | B)        # {2, 3, 4, 6, 8, 9, 10}
print(A & B)        # {6}
print(A - B)        # {2, 4, 8, 10}
print(A <= {2, 4, 6, 8, 10, 12})   # True: A is a subset
```

Databases do the same with tables, though tables are usually multisets (bags) with repeats, and SQL keeps those apart from true sets with `UNION` versus `UNION ALL`. A common bug is expecting set behaviour from a table that has duplicate rows.

**Alternative foundations.** Category theory, and type theory in the form of homotopy type theory, treat structures and the maps between them as the starting point, not sets and membership. They are not rivals in daily practice: most mathematicians work in a way that either foundation could support.

**Where AI meets it.** The links are practical. Retrieval and filtering over data are set operations ([[databases]]), and the events of [[probability]] are sets, so probability models for learning rest on set language. One real tension: a set has no order, but a neural network reads inputs as ordered vectors, so models meant to take a set as input (a collection of points, say) must be built so that shuffling the input cannot change the answer. Treating text as "a set of words" is also a loose picture, since it throws away order. The analogy to sets is only partial wherever repeats and order matter.

?? Why does ZFC not allow "the set of all sets that do not contain themselves"?
- Because such sets are too large to write down.
- *Because that unrestricted rule leads to a contradiction, so sets may only be separated out of existing sets.
- Because sets cannot contain other sets.
- Because the empty set has no members.
>> Russell's argument shows the unrestricted rule is inconsistent, and the separation axiom replaces it.

## 5
**Open problems.** Which foundation is best is a living debate, not a settled matter. Questions that ZFC leaves open, such as the continuum hypothesis, have prompted programmes to find new axioms that are plausible and decide them. Hugh Woodin's work on "ultimate L" is one such programme, and it is not agreed that it will succeed. Others think no single answer exists, and that we should accept several universes of sets.

**Landmarks.**

- Cantor (1870s and 1880s) created set theory proper, proving that the real numbers cannot be listed against the whole numbers, so some infinities are bigger than others.
- Zermelo (1908) gave axioms, later improved by Fraenkel and Skolem in the 1920s, to repair the paradoxes.
- Cohen (1963) invented forcing to show that the continuum hypothesis and the axiom of choice cannot be proved from the other axioms, which opened a large field of independence results.
- The Univalent Foundations programme (the Institute for Advanced Study, 2013) proposed homotopy type theory as a foundation in which equal things are interchangeable, designed to suit computer proof checking.

**Where it is heading.** Debates continue over which foundations for mathematics are best, and newer proposals treat structure rather than sets as the starting point. A practical motivation is that proof assistants must choose a foundation: Lean uses a type theory, while others such as Isabelle use higher-order logic and Mizar a form of set theory. Which choice makes it easiest for people and machines to share a large body of formal mathematics is an engineering and philosophical question together ([[proof-assistants]], [[formal-systems]]).

**Still unknown.** Whether there are natural new axioms that settle the continuum hypothesis, and what it would mean for such an axiom to be "true", are open. So is the question of whether the sets of ZFC describe something real or only a convenient language, which is a matter of philosophy, where mathematicians disagree.

?? What did Cohen show in 1963?
- That the continuum hypothesis is true.
- That ZFC is inconsistent.
- *That the continuum hypothesis cannot be proved from the ZFC axioms (assuming ZFC is consistent).
- That the axiom of choice is false.
>> With Gödel's earlier result, Cohen's forcing showed ZFC neither proves nor disproves the continuum hypothesis.

@@ irrational-numbers
say: Some numbers, such as the square root of 2 and pi, cannot be written as a fraction of two whole numbers, and the first is proved so by contradiction.
mixup: An irrational number is not one that is "messy" or unfinished. It is exactly a number that no fraction of whole numbers equals, and its decimal expansion is the only place where this shows, as one that neither stops nor settles into a repeating block.
real: The ancient Greeks found that the diagonal of a square cannot be measured exactly in units of its side, which means the square root of 2 is not a ratio of whole numbers. Later tradition tells of a Pythagorean punished for revealing it, but that story is a legend and not reliably documented. Johann Heinrich Lambert proved in the 1760s that pi is irrational.

## 1
Take a square whose sides are exactly 1 metre. Draw its diagonal. How long is it?

You might try measuring: it is a bit over 1.4 metres. Try a finer ruler and you get 1.41, then 1.414, then 1.4142. However finely you divide, the diagonal never lands exactly on a mark. The Greeks, who loved ratios, hoped there was some tiny unit that fits a whole number of times into both the side and the diagonal. It turns out there is none, however tiny you make it.

A number that can be written as one whole number over another, like $\frac{3}{4}$ or $\frac{22}{7}$, is called **rational**. The diagonal's length, the square root of 2, is not of that kind. Numbers like it are **irrational**. Pi, the ratio of a circle's circumference to its diameter, is another. They are perfectly good lengths that you can draw with a ruler, yet no fraction describes them exactly.

?? What does it mean for a number to be irrational?
- It is a number that cannot be measured.
- It is a negative number.
- *It cannot be written as one whole number divided by another.
- It is a number with many digits.
>> Rational numbers are ratios of whole numbers; irrational numbers are the lengths and values that no such ratio equals.

## 2
A **rational number** is one that can be written $\frac{p}{q}$ with $p$ and $q$ whole numbers and $q \neq 0$. A real number that is not rational is **irrational**.

**How it shows in decimals.** A real number is rational exactly when its decimal expansion either stops or eventually repeats a block forever. So an irrational number's digits neither stop nor settle into a repeating pattern. Examples are $\sqrt{2} = 1.41421356\ldots$, $\pi = 3.14159265\ldots$ and $e = 2.71828182\ldots$

**The puzzle in the question.** How can we know a number never repeats when we can only ever write finitely many digits? We do not know it by looking at digits. We know it by a **proof**: an argument that assumes the number equals a fraction and shows that leads to a contradiction. Once you have that proof, you know something about all the infinitely many digits at once, without seeing them.

**What it is not.** Irrational does not mean "random": the digits of $\sqrt{2}$ are completely determined. And "never ends" is not the whole story: $0.101001000100001\ldots$ never ends but is built by a pattern, and is also irrational, since it never settles into a repeating block.

**Where you meet it.** Anyone who measures a diagonal, uses pi or presses the square root key meets numbers that no fraction can capture exactly. Calculators show a rounded decimal, and so every digital value of such a number is an approximation ([[floating-point]]).

**How to think about it.** Rational numbers are full of gaps; between any two there are others, yet the number line still has holes only the irrationals fill. That is the idea behind [[completeness-reals]]: the real numbers are the rationals together with all the irrational points needed to leave no gaps. The proof for $\sqrt{2}$ is the classic example of a proof by contradiction ([[reductio]]), which in turn leans on the way numbers factor ([[unique-factorisation]]).

?? Which decimal must belong to a rational number?
- 0.1010010001... (one more zero each time)
- *0.272727... (the block 27 repeating forever)
- 1.41421356... (as far as anyone has computed)
- 3.14159265... (the start of pi)
>> A repeating block can always be turned into a fraction, here $\frac{3}{11}$.

## 3
**Worked proof: $\sqrt{2}$ is irrational.** Suppose, for contradiction, that $\sqrt{2} = \frac{a}{b}$ where $a$ and $b$ are whole numbers with no common factor (we can always reduce a fraction to this form).

1. Square both sides: $2 = \frac{a^2}{b^2}$, so $a^2 = 2b^2$.
2. So $a^2$ is even. If $a$ were odd, $a^2$ would be odd (an odd number is $2k+1$ and its square $4k^2 + 4k + 1$ is odd). So $a$ is even: $a = 2c$.
3. Substitute: $(2c)^2 = 2b^2$, so $4c^2 = 2b^2$, so $b^2 = 2c^2$.
4. Now $b^2$ is even, so by the same argument $b$ is even.
5. Then $a$ and $b$ are both even, so they share the factor 2. This contradicts the choice of $a$ and $b$ with no common factor.

So the assumption was impossible, and $\sqrt{2}$ is not rational.

**Why a rational decimal repeats.** Do long division of $\frac{1}{7}$. The remainders go 1, 3, 2, 6, 4, 5, and then 1 again. The only possible remainders when dividing by 7 are 0 to 6, so after at most 7 steps a remainder repeats, and from there everything repeats: $\frac{1}{7} = 0.142857142857\ldots$ In general, dividing by $q$ gives at most $q$ possible remainders, so the decimal of $\frac{p}{q}$ must stop or repeat within $q$ digits.

**From a repeating decimal back to a fraction.** Let $x = 0.272727\ldots$ Then $100x = 27.272727\ldots$, so $100x - x = 27$, so $x = \frac{27}{99} = \frac{3}{11}$.

**Putting the two together.** Rational means repeating or stopping; irrational means neither. $\sqrt{2}$ was shown not to be a fraction, so its decimal expansion never repeats, even though we shall never see all of it.

**A quick numerical feel.** $1.4142^2 = 1.99996164$ and $1.4143^2 = 2.00024449$, so $\sqrt{2}$ lies between 1.4142 and 1.4143. Fractions can approach it closely: $\frac{99}{70} = 1.414285\ldots$ squares to $\frac{9801}{4900} = 2.00020\ldots$, a little over. None of them ever hits it exactly.

?? In the proof, what contradiction is reached?
- That $\sqrt{2}$ is negative.
- *That $a$ and $b$ are both even yet were chosen to have no common factor.
- That $a^2$ is odd.
- That $b = 0$.
>> Both numbers turn out to be even, which contradicts the starting assumption of a fraction in lowest terms.

## 4
**Under the hood (specialist).** A real number is rational if and only if its expansion in any integer base is eventually periodic. The proof of one direction is the remainder-counting argument above; the converse is the geometric-series trick.

**Generalising the square-root proof.** For a positive whole number $n$, $\sqrt{n}$ is irrational unless $n$ is a perfect square. The proof uses unique factorisation ([[unique-factorisation]]): in $a^2 = n b^2$ the exponent of each prime on the left is even, so for the equation to hold with $a/b$ in lowest terms every prime must appear to an even power in $n$. More generally, the **rational root theorem** says that a rational root $p/q$ in lowest terms of a polynomial with integer coefficients $c_m x^m + \dots + c_0$ must have $p$ dividing $c_0$ and $q$ dividing $c_m$. For $x^2 - 2$ the candidates are $\pm 1, \pm 2$, and none works.

**Algebraic versus transcendental.** An **algebraic** number is a root of a non-zero polynomial with integer coefficients. $\sqrt{2}$ is algebraic. A **transcendental** number is not. Liouville (1844) constructed the first numbers shown to be transcendental. Hermite (1873) proved $e$ is transcendental and Lindemann (1882) proved $\pi$ is, which also shows that squaring the circle with ruler and compass is impossible. Euler (1737) had shown $e$ is irrational. Cantor (1874) showed the algebraic numbers can be listed one by one but the reals cannot, so in a precise sense almost all real numbers are transcendental ([[cardinality]]).

**Approximation.** Continued fractions give the best rational approximations. For $\sqrt{2}$ the convergents are $1, \frac{3}{2}, \frac{7}{5}, \frac{17}{12}, \frac{41}{29}, \frac{99}{70}, \dots$, each from $\frac{a}{b} \to \frac{a + 2b}{a + b}$. The error shrinks quickly but never reaches zero. Irrationality measures describe how well a number can be approximated by fractions; the golden ratio is the hardest to approximate.

**Computing with them.** Hardware uses finite binary approximations ([[floating-point]]), so `0.1 + 0.2 == 0.3` is false in Python, and a square root is correct only to around 16 digits. Exact tools exist:

```python
from fractions import Fraction
from math import isqrt
import sympy
print(isqrt(2))                       # 1, the whole-number part
x = sympy.sqrt(2)                      # kept as an exact symbol
print(sympy.N(x, 30))                  # 1.41421356237309504880168872421
print(Fraction(99, 70) ** 2)           # 9801/4900, close to 2 but not 2
```

A failure mode is testing equality of irrational results with `==` after rounding; use a tolerance, or exact symbolic arithmetic.

**Where AI meets it.** The link is mostly through number representation. Models and hardware store weights and activations as finite approximations, so every irrational constant used inside is rounded ([[floating-point]], [[quantisation]]). That is a practical matter, not a deep similarity. A language model asked for digits of $\pi$ is recalling or computing, not reasoning about irrationality, and some of the proofs about irrationals are good tests of whether a model is truly following a proof by contradiction ([[reductio]]).

?? Which pair correctly states the status of $\sqrt{2}$ and $\pi$?
- Both are rational.
- $\sqrt{2}$ is transcendental and $\pi$ is algebraic.
- *Both are irrational; $\sqrt{2}$ is algebraic and $\pi$ is transcendental.
- Both are algebraic.
>> $\sqrt{2}$ solves $x^2 = 2$, while Lindemann (1882) showed $\pi$ solves no integer polynomial.

## 5
**Open problems.** We know a lot about particular constants, but surprisingly little. The Euler-Mascheroni constant $\gamma$ (the limit of $1 + \frac12 + \dots + \frac1n - \ln n$) has not been proved irrational. It is known that $\pi + e$ and $\pi e$ cannot both be rational, since otherwise $\pi$ and $e$ would be roots of a quadratic with rational coefficients, but nobody has proved that either one is irrational on its own. For the values of the zeta function at odd numbers, Apéry (1978) proved $\zeta(3)$ is irrational, and it is open for $\zeta(5)$.

**Landmarks.**

- Lambert (1760s) proved $\pi$ is irrational using continued fractions, and Legendre extended the argument in 1794 to show $\pi^2$ is irrational too.
- Lindemann (1882) proved $\pi$ is transcendental, ending the search for a ruler-and-compass squaring of the circle.
- Apéry (1978) proved that $\zeta(3) = 1 + \frac{1}{8} + \frac{1}{27} + \dots$ is irrational, a surprise that was met at first with doubt.
- Rivoal (2000) showed that infinitely many of the values $\zeta(3), \zeta(5), \zeta(7), \dots$ are irrational, and Zudilin (2001) narrowed it to at least one among $\zeta(5), \zeta(7), \zeta(9), \zeta(11)$.

**Where it is heading.** Questions such as whether certain constants are irrational remain open, and exact computing with such numbers is an active area of software design. Computer algebra systems and "exact real arithmetic" aim to calculate with numbers like $\sqrt{2}$ and $\pi$ so that you can ask for any number of correct digits on demand, rather than carrying a fixed rounding error. A related line of work uses computers to discover and then prove identities about constants.

**Still unknown.** Are the digits of $\pi$ evenly spread, so that each of 0 to 9 appears a tenth of the time, in every base? This property, called normality, is expected but unproved for $\pi$, $e$ and $\sqrt{2}$. No one knows. It is a good reminder that "irrational" is a weaker property than "looks random".

?? What would it take to prove $\pi$ is normal, and has it been done?
- It has been proved by checking trillions of digits.
- *It requires a proof about all digits, and it has not been done.
- It follows directly from $\pi$ being irrational.
- It was disproved by Lindemann.
>> Digit counts of finite stretches are only evidence, and irrationality does not imply normality.

@@ primes
say: A prime is a whole number above 1 that has no divisors except 1 and itself, and the primes are the building blocks of all other whole numbers.
mixup: 1 is not a prime, and 2 is: it is the only even prime. A prime is not a "rare" or "odd" number as such; it is a number with exactly two divisors, 1 and itself.
real: The sieve of Eratosthenes, from the third century BC, finds all primes up to a limit by crossing out multiples. In 1896 Jacques Hadamard and Charles de la Vallee Poussin each proved, independently, that the number of primes up to x is close to x divided by the natural logarithm of x, the prime number theorem.

## 1
Take twelve counters and try to lay them out in a neat rectangle. You can do 1 by 12, 2 by 6, or 3 by 4. Now try thirteen counters. The only rectangle you can make is a single line of 13. Seven counters: a single line of 7. Nine counters: a 3 by 3 square, so nine is not stuck as a line.

Numbers like 13 and 7, which refuse to be arranged in any rectangle apart from one single row, are **prime**. Numbers like 12 and 9, which can be, are built by multiplying smaller numbers together.

Every whole number bigger than 1 is either prime or built by multiplying primes. Twelve is $2 \times 2 \times 3$. Thirty is $2 \times 3 \times 5$. That makes primes the **building blocks** of the whole numbers, like atoms in chemistry, which is why mathematicians care so much about them.

?? Which counters cannot be arranged in a rectangle with more than one row?
- 12
- 9
- *13
- 15
>> 13 has no divisors other than 1 and 13, so it can only form a single row.

## 2
A **prime number** is a whole number greater than 1 whose only positive divisors are 1 and itself. A whole number greater than 1 that is not prime is called **composite**. The number 1 is neither: it is called a unit.

The first primes are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. There are 15 below 50 and 25 below 100.

**What is not true.**

- 1 is not prime. If it were, factorisation would no longer be unique, since $6 = 2 \times 3 = 1 \times 2 \times 3$ and so on forever ([[unique-factorisation]]).
- 2 is prime, and the only even prime.
- Primes are not "numbers with no pattern at all", but their pattern is subtle. They never run out ([[infinitely-many-primes]]), but they thin out slowly.

**Why mathematicians care.** Every whole number above 1 factors into primes, and in only one way apart from order. That makes primes the atoms of arithmetic. They also matter outside pure maths: protecting online payments and messages depends on the fact that multiplying two big primes is easy while undoing the product is believed to be very hard ([[rsa-maths]], [[crypto]]).

**Where you meet it.** School work on factors and multiples starts with primes. Simplifying a fraction means cancelling common prime factors. Computers use primes for hashing and for coding.

**How to think about it.** An expert treats primes as the answer to "what can't be broken down further by multiplication?" Divisibility and primes are first stated about the whole numbers, which are a [[sets-basics|set]] with extra structure. Questions about them divide into two kinds: easy to state and prove (there are infinitely many), and easy to state but unproved (twin primes, Goldbach). Finding primes is also one of the oldest examples of an [[algorithm]].

?? Why is 1 not counted as a prime?
- Because it is odd.
- Because it is too small to matter.
- *Counting it would break the uniqueness of prime factorisation.
- Because it has no divisors.
>> If 1 were prime, factorisations such as $6 = 2 \times 3 = 1 \times 2 \times 3$ would no longer be unique.

## 3
**Worked example: the sieve of Eratosthenes up to 50.**

1. Write the numbers 2 to 50.
2. Circle 2 and cross out every second number after it (4, 6, 8, ..., 50).
3. The next number not crossed out is 3. Circle it and cross out every third number (6, 9, 12, ...; many are already gone).
4. Next uncrossed: 5. Cross out multiples of 5 from $25$ onwards (25, 35, 45; the rest are already gone).
5. Next uncrossed: 7. Cross out multiples starting from $49$.
6. The next prime would be 11, but $11^2 = 121 > 50$, so we can stop. Everything not crossed out is prime.

Result: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. That is 15 primes.

**Why start at the square.** When you meet a prime $p$, its smaller multiples $2p, 3p, \dots, (p-1)p$ were already crossed out by smaller primes. So the first multiple that is new is $p \times p$. And you only need primes up to $\sqrt{50} \approx 7.07$.

**Testing a single number: is 221 prime?** You only need to try divisors up to $\sqrt{221} \approx 14.87$. If a number $n = ab$ with $a \leq b$, then $a \leq \sqrt{n}$, so a composite has a divisor at most $\sqrt{n}$. Try the primes 2, 3, 5, 7, 11, 13. Dividing by 13 gives $221 = 13 \times 17$. So 221 is composite. It looks prime at a glance, which is a good reminder.

**How many primes?** The prime number theorem says the number of primes up to $x$, written $\pi(x)$, is about $\frac{x}{\ln x}$. Try it:

| x | actual $\pi(x)$ | $x / \ln x$ |
|---|---|---|
| 100 | 25 | about 21.7 |
| 1,000 | 168 | about 144.8 |
| 1,000,000 | 78,498 | about 72,382 |

The estimate is always a little low but the ratio tends to 1. It says that near $x$, roughly one number in $\ln x$ is prime, so about one in 14 near a million.

?? Why can you stop sieving at primes up to $\sqrt{50}$?
- Because 50 is composite.
- *Because any composite number up to 50 has a prime factor of at most $\sqrt{50}$, so it is already crossed out.
- Because primes above 7 are rare.
- Because 7 is the largest prime below 50.
>> A composite $n = ab$ has a factor at most $\sqrt{n}$, so smaller primes cross it out first.

## 4
**Under the hood (specialist).** The central facts are these.

- **Existence of a factorisation.** Every integer $n > 1$ is a product of primes. Proof by strong induction ([[math-induction]]): if $n$ is prime, done; otherwise $n = ab$ with $1 < a, b < n$, and each factors by hypothesis.
- **Uniqueness** up to order, and **Euclid's lemma** (if a prime $p$ divides $ab$ then $p$ divides $a$ or $b$): see [[unique-factorisation]] and [[euclid-gcd]].
- **Infinitude:** [[infinitely-many-primes]].
- **Prime number theorem** (Hadamard and de la Vallee Poussin, 1896): $\pi(x) \sim \frac{x}{\ln x}$ as $x \to \infty$. A finer version is $\pi(x) \approx \operatorname{Li}(x)$, with the logarithmic integral.
- **Dirichlet's theorem** (1837): if $\gcd(a, d) = 1$, the progression $a, a+d, a+2d, \dots$ contains infinitely many primes.
- **Riemann hypothesis** (1859, open): all non-trivial zeros of the zeta function lie on the line with real part $\frac12$. It would give the tightest known control on how far $\pi(x)$ strays from $\operatorname{Li}(x)$.

**Algorithms.**

| Task | Method | Cost |
|---|---|---|
| List all primes up to $N$ | Sieve of Eratosthenes | about $N \log \log N$ operations, $O(N)$ memory |
| Test one number | Trial division | up to $\sqrt{n}$ steps, only for small $n$ |
| Test a big number | Miller-Rabin (randomised; Miller 1976, Rabin 1980) | polynomial in the number of digits; error below $4^{-k}$ after $k$ rounds |
| Prove primality | AKS (Agrawal, Kayal and Saxena, 2002) | deterministic and polynomial in the number of digits, slow in practice |
| Factor | Number field sieve | sub-exponential, not polynomial |

```python
def sieve(n):
    is_p = bytearray([1]) * (n + 1)
    is_p[0:2] = b"\x00\x00"
    for i in range(2, int(n**0.5) + 1):
        if is_p[i]:
            is_p[i*i::i] = bytearray(len(is_p[i*i::i]))
    return [i for i, v in enumerate(is_p) if v]

print(len(sieve(10**6)))    # 78498
```

Testing primality is easy and factoring is believed hard, a gap that [[rsa-maths]] relies on ([[complexity]]). Big primes for cryptography are found by picking random numbers of the right size and testing them with Miller-Rabin; by the prime number theorem about one in 700 numbers near $2^{1024}$ is prime.

**Where AI meets it.** The link is thin and should be stated honestly. Primality is a hard target for learned models, because the property has no simple local pattern. A network trained on examples can fit the range of numbers it saw without finding a rule that holds for larger ones, which is a neat illustration of the difference between fitting data and capturing structure. Large-scale searches such as the Great Internet Mersenne Prime Search use ordinary computing, not learning. Cryptographic uses of primes sit under [[crypto]].

?? Why does Miller-Rabin suit generating large primes for cryptography?
- It factors the number completely.
- It never makes an error.
- *It decides primality quickly with an error probability that shrinks rapidly with each round.
- It only works on numbers below a million.
>> It is a fast randomised test, so a few dozen rounds make a mistaken answer astronomically unlikely.

## 5
**Open problems.** Mathematicians keep hunting for patterns in the primes and for ever larger examples, and the deepest questions about how they are spread are still unsolved.

- **Riemann hypothesis** (1859): its truth would pin down the error in the prime number theorem. It is one of the Clay Mathematics Institute's seven Millennium Prize Problems.
- **Goldbach's conjecture** (1742): every even number above 2 is a sum of two primes. It has been checked by computer to about $4 \times 10^{18}$ and is unproved.
- **Twin prime conjecture:** there are infinitely many pairs of primes that differ by 2. In 2013 Yitang Zhang proved that there are infinitely many pairs of primes within 70 million of each other; James Maynard, and Terence Tao independently, then cut the bound to 600, and the Polymath8b collaborative project later brought it to 246. The gap of 2 is not reached.
- **Records.** The largest known prime, as far as the sources for this page go, is the Mersenne prime $2^{136279841} - 1$, found in October 2024 by Luke Durant, with over 41 million digits. It was found within the GIMPS project, using graphics processors.

**Landmarks.**

- Hadamard (1896) and de la Vallee Poussin (1896) proved the prime number theorem.
- Green and Tao (2004) proved that the primes contain arithmetic progressions of every finite length, such as 3, 5, 7 (length 3) and longer ones.
- Agrawal, Kayal and Saxena (2002) showed primality can be decided deterministically in polynomial time.

**Where it is heading.** New primes keep being found, and with them better algorithms. The field of analytic number theory continues to chase the Riemann hypothesis and bounds on prime gaps. Quantum computers could factor large numbers in principle ([[shor]]), which would change what primes are used for in cryptography ([[pqc]]).

**Still unknown.** Whether primes can be described by any formula that is simple and efficient, how regular their gaps really are, and whether the Riemann hypothesis is true, remain open. Not even the existence of infinitely many primes of the form $n^2 + 1$ is known.

?? What did Green and Tao prove in 2004?
- That there are infinitely many twin primes.
- That every even number is a sum of two primes.
- *That the primes contain arithmetic progressions of every finite length.
- That the Riemann hypothesis is true.
>> Their theorem finds arbitrarily long sequences of primes with a constant difference, such as 3, 5, 7.

@@ euclid-gcd
say: To find the largest number dividing two numbers, keep replacing the larger by its remainder on division by the smaller until the remainder is zero.
mixup: The method does not need the prime factors of either number, which are hard to find for big numbers. It works only with remainders, and that is why it stays fast when factoring would be hopeless.
real: Euclid described this method in his Elements, in Book VII, around 300 BC, making it one of the oldest algorithms still in everyday use. In 1844 Gabriel Lame showed that the number of division steps never exceeds five times the number of digits of the smaller number, in one of the first uses of Fibonacci numbers to analyse an algorithm.

## 1
You have a floor 1071 cm long and 462 cm wide, and you want to cover it with the largest possible square tiles, with no cutting. What tile size works?

Try this. Lay 462 cm tiles along the long side: two fit, using 924 cm, and 147 cm is left over. So whatever tile fits both sides must also fit that leftover 147 cm strip. Now your problem is smaller: tiles that fit 462 and 147. Lay 147 cm tiles along 462: three fit, using 441, and 21 is left. Now the problem is 147 and 21. And 147 is exactly seven times 21, with nothing left.

So the biggest square tile is 21 cm. You never needed to know how 1071 or 462 break into smaller factors. You only kept cutting off the part that fits and looked at what was left, until nothing was left.

That is **Euclid's algorithm** for the **greatest common divisor** (also called the highest common factor): the largest number that divides both.

?? In the tile story, why can you throw away the larger number and keep the leftover?
- Because the leftover is always smaller than half.
- Because tiles are always square.
- *Because any size that fits both original sides also fits the leftover strip, so the answer is unchanged.
- Because the larger number is never needed.
>> A common divisor of the two numbers also divides what is left after removing whole copies of the smaller one.

## 2
The **greatest common divisor** $\gcd(a, b)$ of two whole numbers (not both zero) is the largest whole number that divides both. **Euclid's algorithm** computes it using one fact:

$$\gcd(a, b) = \gcd(b, a \bmod b)$$

where $a \bmod b$ is the remainder when $a$ is divided by $b$. Repeat, replacing the pair by (smaller, remainder), until the remainder is 0. The last non-zero number is the answer, because $\gcd(a, 0) = a$.

**Why the rule is true.** Write $a = qb + r$. Any number dividing both $a$ and $b$ divides $a - qb = r$. Any number dividing both $b$ and $r$ divides $qb + r = a$. So the pairs $(a, b)$ and $(b, r)$ have exactly the same common divisors, hence the same greatest one.

**What it is not.** It is not the method of listing all factors of both numbers, nor of comparing prime factorisations ([[unique-factorisation]]). Those work for small numbers and become hopeless for large ones. Euclid's method is also not guesswork: it always finishes, since the remainders strictly decrease and cannot go below zero.

**Where you meet it.** Calculators that simplify fractions divide top and bottom by their gcd. Software that handles large numbers uses it. It is the textbook example of an [[algorithm]]: a precise recipe that always finishes. Its running time grows only with the number of digits ([[big-o]]), which is why it stays fast for huge numbers.

**How to think about it.** An expert sees the algorithm as repeated shrinking: each step keeps the answer fixed but makes the numbers smaller. This idea of an invariant (something that stays true as the problem shrinks) is the same one used in proofs by [[math-induction]]. Running it backwards also gives something extra: a way to write the gcd as a combination of the two original numbers, which is how inverses are found in [[modular-arithmetic]].

?? What is $\gcd(48, 18)$ by Euclid's algorithm?
- 3
- 12
- *6
- 9
>> 48 = 2×18 + 12, then 18 = 1×12 + 6, then 12 = 2×6 + 0, so the answer is 6.

## 3
**Worked example: $\gcd(1071, 462)$.**

| Step | Division | Remainder |
|---|---|---|
| 1 | 1071 = 2 × 462 + 147 | 147 |
| 2 | 462 = 3 × 147 + 21 | 21 |
| 3 | 147 = 7 × 21 + 0 | 0 |

The last non-zero remainder is 21, so $\gcd(1071, 462) = 21$. Check: $1071 = 21 \times 51$ and $462 = 21 \times 22$, and 51 and 22 share no factor.

**Going backwards: the extended algorithm.** Rearrange each step to isolate its remainder:

- $147 = 1071 - 2 \times 462$
- $21 = 462 - 3 \times 147$

Substitute the first into the second: $21 = 462 - 3(1071 - 2 \times 462) = 7 \times 462 - 3 \times 1071$. Check: $7 \times 462 = 3234$, $3 \times 1071 = 3213$, and $3234 - 3213 = 21$. So the gcd is a whole-number combination of the two original numbers. This is **Bezout's identity**.

**Use it for an inverse.** What is the inverse of 7 modulo 26, that is, a number $x$ with $7x \equiv 1$ (mod 26)? Run Euclid: $26 = 3 \times 7 + 5$, $7 = 1 \times 5 + 2$, $5 = 2 \times 2 + 1$. Back-substitute: $1 = 5 - 2 \times 2 = 5 - 2(7 - 5) = 3 \times 5 - 2 \times 7 = 3(26 - 3 \times 7) - 2 \times 7 = 3 \times 26 - 11 \times 7$. So $-11 \times 7 \equiv 1$, and $-11 \equiv 15$ (mod 26). Check: $7 \times 15 = 105 = 4 \times 26 + 1$. The inverse is 15.

**Simplifying a fraction.** $\frac{462}{1071}$: divide both by their gcd 21 to get $\frac{22}{51}$, already in lowest terms.

**How slow can it be?** The slowest case is a pair of neighbouring Fibonacci numbers. For $\gcd(89, 55)$ the quotients are all 1 and the steps are 89, 55, 34, 21, 13, 8, 5, 3, 2, 1, 1... a total of 9 divisions. Each step shrinks the numbers by about the golden ratio, roughly 1.618, at worst.

?? Using the extended algorithm, which is the combination giving $21$ from 1071 and 462?
- $3 \times 1071 + 7 \times 462$
- *$7 \times 462 - 3 \times 1071$
- $2 \times 1071 - 3 \times 462$
- $1071 - 462$
>> $3234 - 3213 = 21$, found by substituting each remainder back into the next line.

## 4
**Under the hood (specialist).** **Correctness.** The identity $\gcd(a, b) = \gcd(b, a \bmod b)$ holds for $b > 0$. Termination: the second argument is a non-negative integer that strictly decreases at each step.

**Bezout's identity.** For integers $a, b$ not both zero there exist integers $x, y$ with $ax + by = \gcd(a, b)$. In particular $a$ and $b$ are coprime exactly when some combination equals 1. This leads to **Euclid's lemma**: if a prime $p$ divides $bc$ and does not divide $b$, then $\gcd(p, b) = 1$, so $px + by = 1$, so $c = pcx + bcy$, and $p$ divides both terms, so $p \mid c$. That lemma proves unique factorisation ([[unique-factorisation]]).

**Running time.** Lame (1844): if $a > b > 0$ and the algorithm takes $n$ division steps, then $b \geq F_{n}$ (the Fibonacci number, with $F_1 = F_2 = 1$) and $a \geq F_{n+1}$. So the number of steps is at most about $\log_\varphi b$, where $\varphi = \frac{1 + \sqrt5}{2}$, roughly $4.8 \log_{10} b$. For two numbers of 1,000 digits each, at most about 4,800 steps. Each step is a division, so the total bit cost is quadratic in the number of digits with schoolbook division.

```python
def egcd(a, b):
    """Return (g, x, y) with a*x + b*y = g = gcd(a, b)."""
    if b == 0:
        return a, 1, 0
    g, x, y = egcd(b, a % b)
    return g, y, x - (a // b) * y

print(egcd(1071, 462))     # (21, -3, 7)
print(pow(7, -1, 26))      # 15, modular inverse (Python 3.8 and later)
```

**Variants.**

| Method | Idea | Note |
|---|---|---|
| Binary gcd (Stein, 1967) | Use only subtraction, halving and parity tests | Avoids division; fast on hardware |
| Lehmer's algorithm | Use leading digits to do many steps at once | Used in big-number libraries |
| Half-gcd (Schonhage, 1971 and later) | Divide-and-conquer with fast multiplication | Nearly linear cost up to logarithmic factors |

**Failure modes.** Negative inputs (languages differ in how `%` treats them), a zero argument, and overflow in the extended coefficients with fixed-width integers.

**Why it is not hard for large inputs.** Factoring a 2,000-bit number is believed infeasible with current methods, while gcd takes microseconds. This gap is what lets [[rsa-maths]] work: gcd and inverse computations are the easy side. Questions of the form "how fast can any gcd method be?" belong to [[complexity]].

?? Why is the number of steps in Euclid's algorithm small even for huge numbers?
- Because it tries only prime divisors.
- Because it stops as soon as the numbers are coprime.
- *Because the numbers shrink by a constant factor every couple of steps, so the steps grow with the number of digits.
- Because it uses a lookup table.
>> Lame's analysis shows the worst case is consecutive Fibonacci numbers, which still shrink geometrically.

## 5
**Open problems.** How fast can the greatest common divisor be computed? The best known methods run in time close to the cost of multiplying the numbers, up to logarithmic factors. Whether there is a radically faster way, or whether gcd can be parallelised well, is not settled. Whether gcd lies in the class of problems that parallel computers solve in very short time (the class NC) is a known open question.

**Landmarks.**

- Euclid (about 300 BC) set out the method in the Elements, Book VII, for pairs of numbers; Book X applies the same idea to lengths and shows when two lengths have no common measure ([[irrational-numbers]]).
- Lame (1844) analysed the running time, an early example of studying how an algorithm's cost depends on input size ([[big-o]]).
- Stein (1967) described the binary gcd, which suits computers because it needs only shifts and subtractions.
- Schonhage (1971) gave a fast algorithm for gcd of large numbers, and later work refined it into the half-gcd methods used in libraries.

**Where it is heading.** Faster versions of the method for very large numbers matter for cryptography, and how fast any such method can be is still being studied. Practical work covers constant-time gcd and inversion, which resist timing attacks on secret keys. Researchers in 2019 published a constant-time method of this kind (Bernstein and Yang) that has been adopted in some cryptographic software. Euclid's idea also generalises: the same algorithm computes gcds of polynomials and of other number systems where division with remainder works, and the structures where it works are called Euclidean domains ([[rings-fields]]).

**Still unknown.** There is no known lower bound showing that gcd needs more than nearly linear time, nor a known way to beat it. The behaviour of the algorithm on average, which has been well studied with continued fractions, is understood; but the exact relationship between gcd speed and other number-theory problems is less clear.

?? What did Lame's 1844 analysis show?
- That the algorithm can run forever on some inputs.
- That gcd needs the prime factors.
- *That the number of steps is at most about five times the digits of the smaller number, with Fibonacci pairs as the worst case.
- That the algorithm is slower than factoring.
>> It gave a clear bound on the steps in terms of digits, linking the method to the Fibonacci numbers.

@@ unique-factorisation
say: Every whole number above 1 can be written as a product of primes in exactly one way, apart from the order of the factors.
mixup: Existence and uniqueness are two separate claims. Every number can be broken into primes, which is easy to see; that there is only one way to do it is the deeper statement, and it fails in some other number systems.
real: Carl Friedrich Gauss gave a clear statement and proof of unique factorisation in his book Disquisitiones Arithmeticae in 1801. In the 1840s Ernst Kummer found that in some richer number systems unique factorisation fails, and his repair, ideal numbers, was later recast by Richard Dedekind as ideals.

## 1
Take a number, 360, and break it into smaller factors, as if taking apart a Lego model. 360 is 6 times 60. Break 6 into 2 and 3. Break 60 into 6 and 10, then those into 2 and 3, and 2 and 5. Keep going until every piece is a prime, one that cannot be broken further. You end up with 2, 3, 2, 3, 2, 5: three 2s, two 3s and one 5.

Now start differently: 360 is 8 times 45. Then 8 is 2 times 4, and 4 is 2 times 2, and 45 is 5 times 9, and 9 is 3 times 3. Prime pieces: 2, 2, 2, 5, 3, 3. The same bag of primes as before: three 2s, two 3s and one 5.

That is not a coincidence. Whatever way you break a number down, you finish with exactly the same bag of primes. A number's prime factors are like its fingerprint or its DNA: it has one and only one. That is **unique prime factorisation**.

?? You split 90 into primes two different ways. What will you find?
- Different primes, since there are many ways to split.
- *The same primes, 2, 3, 3, 5, only perhaps in a different order.
- Primes that depend on the first split.
- Sometimes 1 appears as a prime.
>> Every route ends with the same prime factors, because they are unique apart from order.

## 2
**Statement.** Every whole number $n > 1$ can be written as a product of primes, and this can be done in only one way apart from the order of the factors. For example $360 = 2^3 \times 3^2 \times 5$ and no other bag of primes multiplies to 360.

The claim has two halves.

- **Existence.** Every $n > 1$ is prime or a product of smaller numbers, each of which is prime or a product of smaller numbers, and so on. The process must stop, so you end with primes. This half is easy ([[primes]]).
- **Uniqueness.** Two different bags of primes never give the same product. This half is less obvious, and needs a real argument.

**Why it matters.** School maths uses prime factors to simplify fractions and find common multiples, and the uniqueness is what makes those methods reliable: the gcd and lowest common multiple of two numbers can be read off their prime factorisations. It also lets us treat a number as a list of exponents, one for each prime, so that multiplying numbers adds the exponents. The security of public-key encryption relies on it too: the public product has only one way to split into primes ([[rsa-maths]]).

**What it is not.** It does not say the factorisation is easy to find: that is a separate, hard problem for large numbers. And it is not true for every kind of number system.

**How to think about it.** An expert treats a whole number as a point in a space with one coordinate per prime: 360 is $(3, 2, 1, 0, 0, \dots)$. Uniqueness says that this address is well defined. Statements about divisibility become statements about comparing coordinates. The proof of uniqueness leans on a lemma from [[euclid-gcd]], and the infinitude of primes ([[infinitely-many-primes]]) and the proof that $\sqrt{2}$ is irrational ([[irrational-numbers]]) each use it in a quiet way. This is also why 1 is not counted as prime.

?? What does uniqueness of factorisation say about 360 and 1?
- 360 has several prime factorisations.
- *360 has one prime factorisation up to order, and 1 is not used as a prime so that this stays true.
- 1 is the only prime factor of any number.
- Uniqueness holds only for even numbers.
>> If 1 counted as a prime you could insert it any number of times, breaking uniqueness.

## 3
**Worked example 1: gcd and lcm from factorisations.** Take 84 and 126.

- $84 = 2^2 \times 3 \times 7$
- $126 = 2 \times 3^2 \times 7$

For the gcd take the smaller exponent of each prime: $2^1 \times 3^1 \times 7^1 = 42$. For the lowest common multiple take the larger: $2^2 \times 3^2 \times 7 = 252$. Check with Euclid: $126 = 1 \times 84 + 42$, $84 = 2 \times 42$, so $\gcd = 42$. Also $\gcd \times \text{lcm} = 42 \times 252 = 10584 = 84 \times 126$.

**Worked example 2: is a number a perfect square?** A number is a perfect square exactly when every prime has an even exponent in its factorisation. $360 = 2^3 \times 3^2 \times 5$ has odd exponents 3 and 1, so it is not a square. $3600 = 2^4 \times 3^2 \times 5^2$ has all even exponents, so $3600 = 60^2$. This is exactly the argument that $\sqrt{2}$ is irrational: in $a^2 = 2b^2$ the prime 2 would appear to an even power on the left and an odd power on the right, which uniqueness forbids.

**Worked example 3: a world where uniqueness fails.** Consider the even numbers $2, 4, 6, 8, \dots$ with ordinary multiplication, and call an even number "unbreakable" if it is not a product of two even numbers. Then 2, 6, 10, 14, 30 are unbreakable (each is 2 more than a multiple of 4). Now $60 = 2 \times 30 = 6 \times 10$: two different unbreakable factorisations of the same number. So uniqueness is not automatic; it depends on the system.

**A deeper example: $\mathbb{Z}[\sqrt{-5}]$.** In the numbers $a + b\sqrt{-5}$ with $a, b$ whole, $6 = 2 \times 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$. Using the norm $N(a + b\sqrt{-5}) = a^2 + 5b^2$ (which multiplies when numbers multiply): $N(2) = 4$, $N(3) = 9$, and $N(1 \pm \sqrt{-5}) = 6$. No element has norm 2 or 3, because $a^2 + 5b^2$ never equals 2 or 3. So none of these four numbers can be split further, and they are not equivalent to one another. Two genuinely different factorisations of 6 into unbreakable pieces.

**Proof sketch of uniqueness for whole numbers.** Use Euclid's lemma: if a prime $p$ divides $ab$ then $p$ divides $a$ or $b$. Suppose two factorisations of the same number exist. Take a prime from the first; it divides the product of the second, so it equals one of the primes there; cancel it and repeat on a smaller number.

?? In the even numbers, why does the 'unique factorisation' fail for 60?
- Because 60 is odd.
- *Because $60 = 2 \times 30 = 6 \times 10$ gives two different lists of unbreakable even numbers.
- Because 60 is prime.
- Because 2 does not divide 60.
>> Within that system, 2, 30, 6 and 10 are all unbreakable, and the two products are the same number.

## 4
**Under the hood (specialist).** **Theorem (stated and proved clearly by Gauss in 1801).** Every integer $n > 1$ is a product of primes, uniquely up to order.

**Proof of existence.** Strong induction ([[math-induction]]): if $n$ is prime we are done; otherwise $n = ab$ with $1 < a, b < n$, and each factors by the hypothesis.

**Proof of uniqueness.** It uses **Euclid's lemma**: if $p$ is prime and $p \mid ab$ then $p \mid a$ or $p \mid b$. Proof: if $p \nmid a$ then $\gcd(p, a) = 1$ since the only divisors of $p$ are 1 and $p$. By Bezout ([[euclid-gcd]]) there are integers $x, y$ with $px + ay = 1$. Multiply by $b$: $b = pbx + aby$. The prime $p$ divides $pbx$ and divides $aby$ (as $p \mid ab$), so $p \mid b$. Then, if $p_1 \cdots p_r = q_1 \cdots q_s$ are two factorisations, $p_1$ divides the right side, so $p_1 = q_j$ for some $j$; cancel and induct on $r$.

An alternative proof of uniqueness takes a smallest number with two factorisations and derives a contradiction, without Bezout. A proof by contradiction of this kind is common ([[reductio]]).

**Generalisation.** In a general ring ([[rings-fields]]), an element is **irreducible** if it cannot be written as a product of two non-units, and **prime** if whenever it divides a product it divides a factor. In whole numbers these coincide. A **unique factorisation domain** (UFD) is a ring where every non-zero non-unit is a product of irreducibles, uniquely up to order and units. Euclidean domains, those where division with remainder works, are principal ideal domains, which are UFDs. Examples: $\mathbb{Z}$, polynomials over a field, and the Gaussian integers $\mathbb{Z}[i]$. Non-example: $\mathbb{Z}[\sqrt{-5}]$, as above, where 2 is irreducible but not prime, since $2 \mid (1 + \sqrt{-5})(1 - \sqrt{-5})$ but 2 divides neither factor.

**Ideals repair the failure.** Dedekind (1870s) showed that in rings of algebraic integers, every non-zero ideal factors uniquely into prime ideals, though numbers themselves may not. For $\mathbb{Z}[\sqrt{-5}]$, the element 6 corresponds to a product of prime ideals in a unique way. The size of the failure is measured by the **class group**, which is trivial exactly when the ring has unique factorisation.

**Link with history.** In 1847 Gabriel Lame presented a proof of Fermat's last theorem that assumed unique factorisation in certain rings of cyclotomic integers; Joseph Liouville raised doubts about that assumption, and Kummer pointed out that unique factorisation does fail for some cyclotomic integers. The theorem was eventually proved by Andrew Wiles in 1995 by other means.

```python
from sympy import factorint
print(factorint(360))       # {2: 3, 3: 2, 5: 1}
print(factorint(3233))      # {53: 1, 61: 1}
```

Finding the factorisation is believed hard for products of two large primes ([[complexity]]).

?? In $\mathbb{Z}[\sqrt{-5}]$, why is 2 irreducible but not prime?
- Because 2 is odd there.
- *Because 2 divides $(1+\sqrt{-5})(1-\sqrt{-5}) = 6$ but divides neither factor.
- Because $N(2) = 2$.
- Because $2 = \sqrt{-5}\times\sqrt{-5}$.
>> A prime must divide a factor whenever it divides a product, and 2 fails that test here.

## 5
**Open problems.** The structure of class groups of number fields is still poorly understood. Gauss's class number problem (which imaginary quadratic fields have class number 1, so that unique factorisation holds) was solved: Heegner (1952), Baker (1966) and Stark (1967) showed that there are exactly nine, with the rings of integers of $\mathbb{Q}(\sqrt{-d})$ for $d = 1, 2, 3, 7, 11, 19, 43, 67, 163$. For real quadratic fields it is conjectured, but not proved, that infinitely many have class number 1 (a conjecture often linked with Gauss).

**Landmarks.**

- Gauss (1801) gave a clear statement and proof of the theorem in the Disquisitiones Arithmeticae, the same book that introduced the notation of [[modular-arithmetic]].
- Kummer (1840s) introduced ideal numbers to restore unique factorisation in cyclotomic integers, and proved Fermat's last theorem for a large class of exponents (the regular primes).
- Dedekind (1871 onwards) defined ideals and proved unique factorisation of ideals in rings of integers of number fields, which became the basis of algebraic number theory.
- Stark (1967) and Baker (1966) independently, building on Heegner (1952), settled the list of imaginary quadratic fields with unique factorisation.

**Where it is heading.** In some richer number systems factorisation is not unique, and mathematicians study how to repair that, which has shaped modern number theory. Today the repair appears in the Langlands programme and in studies of class groups using computers: algorithms for computing class groups and unit groups in number fields are a core tool. Efficient factoring itself is an algorithmic question, and the best known classical algorithm, the general number field sieve, runs in sub-exponential time; a quantum computer could do it in polynomial time in principle ([[shor]]).

**Still unknown.** Is there a fast classical method to factor integers? Nobody has proved that there is not, and nobody has found one. Is the class number 1 for infinitely many real quadratic fields? That is open. And whether a more elementary proof of the strong results about class groups exists is unclear.

?? What did Dedekind's ideals achieve?
- They made all rings have unique factorisation of numbers.
- *They restored unique factorisation, of ideals rather than numbers, in rings of algebraic integers.
- They proved Fermat's last theorem.
- They showed that 1 is prime.
>> Factoring ideals into prime ideals is unique even when numbers themselves do not factor uniquely.

@@ infinitely-many-primes
say: Euclid showed that the primes never run out: multiply any finite list of primes together and add 1, and the result has a prime factor not on the list.
mixup: The product plus 1 is not always prime. It only has to have a prime factor that is missing from your list. For 2, 3, 5, 7, 11, 13 the result is 30031, which is 59 times 509, and neither factor was on the list.
real: Euclid's Elements, written around 300 BC, contains this proof as Proposition 20 of Book IX. It is still taught almost unchanged. In 1737 Leonhard Euler gave a different proof by showing that the sum of the reciprocals of the primes grows without limit, which tells us the primes are not only infinite but fairly dense.

## 1
Imagine someone claims they have written down every prime number on a long scroll: 2, 3, 5, 7, and so on up to some last one. You want to show them they are wrong without searching for a missing prime.

Here is Euclid's trick. Multiply every prime on the scroll together, then add 1. Call the result the new number. Try dividing the new number by any prime on the scroll. Each one leaves a remainder of exactly 1, because the product part is a multiple of that prime and the extra 1 is left over. So none of the primes on the scroll divides the new number.

But every number bigger than 1 is either prime or built from primes. So the new number is either a prime itself, or it has a prime factor, and in both cases that prime is not on the scroll. The scroll was incomplete. Since the same trick works on any scroll, however long, the list of primes can never be finished.

?? Why does the scroll trick work?
- Because the new number is always prime.
- Because the scroll was too short.
- *Because the new number leaves remainder 1 when divided by every prime on the scroll, so any prime factor it has must be missing from the scroll.
- Because adding 1 always makes a number odd.
>> No listed prime divides the new number, yet it must have a prime factor, which therefore lies outside the list.

## 2
**Theorem.** There are infinitely many prime numbers.

**Euclid's argument.** Take any finite list of primes $p_1, p_2, \dots, p_k$. Let $N = p_1 p_2 \cdots p_k + 1$. Then $N > 1$, so $N$ has at least one prime factor $q$. If $q$ were one of the $p_i$, then $q$ would divide both $N$ and the product $p_1 \cdots p_k$, so it would divide their difference, which is 1. No prime divides 1, so $q$ is not on the list. Therefore no finite list contains all primes.

**What the proof does not say.**

- It does not say $N$ is prime. For $\{2, 3, 5, 7, 11, 13\}$, $N = 30031 = 59 \times 509$, composite.
- It does not produce primes in order, or say how large the next prime is.
- It is often told as a proof by contradiction ("suppose the list is complete..."), and many textbooks do so ([[reductio]]). Euclid himself did not phrase it that way: he showed that for any given finite collection you can find another prime outside it, a direct argument ([[proof-direct]]).

**Where you meet it.** Students meet this as one of the first elegant proofs by contradiction. It is also why cryptography never runs out of large primes to choose ([[rsa-maths]]). A reader may ask whether "infinitely many primes" means primes are as common as numbers. They are not. Infinitely many primes is a different claim from the primes being a larger infinity than the whole numbers; they are not ([[cardinality]]). The primes and the whole numbers can be paired off one to one, in order.

**How to think about it.** An expert sees a proof that turns a finite list into a certificate for one more item. The only property used is that every whole number above 1 has a prime factor, which we get from [[unique-factorisation]] (or from the plain existence half of it). The shape "any finite list can be extended" is the standard way to prove that something is endless without exhibiting the endless thing.

?? In Euclid's proof with the list {2, 3, 5}, what is $N$ and what does it show?
- $N = 30$, which shows 30 is prime.
- *$N = 31$, which is prime and not on the list.
- $N = 32$, which is a power of 2.
- $N = 10$, which shows 10 is composite.
>> $2 \times 3 \times 5 + 1 = 31$, a prime outside {2, 3, 5}.

## 3
**Worked example: three lists.**

| List of primes | Product | N = product + 1 | What N is |
|---|---|---|---|
| 2, 3, 5 | 30 | 31 | prime |
| 2, 3, 5, 7 | 210 | 211 | prime |
| 2, 3, 5, 7, 11 | 2310 | 2311 | prime |
| 2, 3, 5, 7, 11, 13 | 30030 | 30031 | $59 \times 509$ |

In the last row $N$ is composite, but each of its prime factors, 59 and 509, is missing from the list, exactly as the theorem requires. Check: $59 \times 509 = 30031$. And 30031 leaves remainder 1 when divided by 2, 3, 5, 7, 11 and 13.

**A smaller list that is not "the first primes".** Take only $\{3, 7\}$. Then $N = 22 = 2 \times 11$. Both 2 and 11 are missing from the list. The list need not be the first few primes.

**A different proof: huge gaps.** Primes can be separated by arbitrarily long runs of composite numbers. Take $n! + 2, n! + 3, \dots, n! + n$. The number $n! + j$ for $2 \leq j \leq n$ is divisible by $j$, and is larger than $j$, so it is composite. That is $n - 1$ composite numbers in a row. Try $n = 5$: $122, 123, 124, 125$ are $2 \times 61$, $3 \times 41$, $4 \times 31$, $5 \times 25$, all composite.

**The reciprocals diverge.** Euler (1737) showed that $\frac12 + \frac13 + \frac15 + \frac17 + \frac1{11} + \dots$ grows without bound (extremely slowly). Since a sum over finitely many primes is a finite number, there must be infinitely many primes. It grows like $\ln \ln x$, which is very slow: the sum over all primes below ten million is only about 3.04, and to push it past 5 you would need primes up to roughly $10^{49}$. This gives more information than Euclid's proof: primes are dense enough that their reciprocals add to infinity, unlike the squares, whose reciprocals sum to a finite number.

**Checklist for the proof.**

1. Start from any finite list.
2. Build $N = (\text{product}) + 1$.
3. Note $N > 1$ so it has a prime factor $q$.
4. Show $q$ is not on the list, since it would divide 1.

?? In the list {3, 7}, $N = 22$. What does the proof conclude?
- That 22 is prime.
- That 3 and 7 are the only primes.
- *That 22 has a prime factor, 2 or 11, which is not in {3, 7}.
- That the proof fails, because 22 is even.
>> 22 is composite, but its prime factors 2 and 11 are both outside the list, which is all the argument needs.

## 4
**Under the hood (specialist).** **Euclid's theorem** needs only that every integer $n > 1$ has a prime divisor. A proof of that by least counterexample: the smallest divisor greater than 1 of $n$ is prime, since a smaller divisor greater than 1 of it would also divide $n$.

**Other proofs.**

- **Euler (1737).** Use the product formula $\sum_{n \geq 1} n^{-s} = \prod_{p} (1 - p^{-s})^{-1}$ for $s > 1$, which holds because of unique factorisation ([[unique-factorisation]]). As $s$ decreases to 1 the left side grows without bound, which a product over only finitely many primes could not do, so there are infinitely many primes. More precisely $\sum_{p \leq x} \frac1p = \ln \ln x + M + o(1)$ (Mertens, 1874), where $M \approx 0.2615$.
- **Furstenberg (1955).** Give the integers a topology whose open sets are unions of arithmetic progressions; each progression is both open and closed; if the primes were finite, the set $\{-1, 1\}$ would be open, which is impossible since open sets here are infinite ([[topology-intro]]).
- **Polya's proof** uses Fermat numbers $F_n = 2^{2^n} + 1$: any two are coprime, since $F_m \mid F_n - 2$ for $m < n$, so each has a prime factor not shared with the others, giving infinitely many primes.

**Stronger results.**

- **Dirichlet (1837):** if $\gcd(a, d) = 1$, the progression $a + nd$ contains infinitely many primes. There are infinitely many primes of the form $4n + 3$ with an Euclid-like proof, but the general case needs analysis.
- **Prime number theorem (1896):** the number of primes up to $x$ is asymptotic to $\frac{x}{\ln x}$ ([[primes]]).
- **Bertrand's postulate** (proved by Chebyshev, 1852): for every $n > 1$ there is a prime between $n$ and $2n$.

**Making the proof run.** The following builds new primes by Euclid's method:

```python
from sympy import factorint

def euclid_step(primes):
    n = 1
    for p in primes:
        n *= p
    n += 1
    return min(factorint(n))          # smallest prime factor of N

ps = [2]
for _ in range(7):
    ps.append(euclid_step(ps))
print(ps)    # [2, 3, 7, 43, 13, 53, 5, 6221671]
```

This produces the **Euclid-Mullin sequence**. It is not known whether every prime eventually appears in it. Note the proof gives no useful bound on where the next prime is: $N$ is at most the product plus 1, which is far larger than the true gap.

**Computational reality.** Large primes are found by random sampling and a primality test, not by this construction ([[primes]], [[rsa-maths]]). The tool GIMPS searches for Mersenne primes, which have the form $2^p - 1$; it is not known if there are infinitely many of those.

**Common errors.** Claiming $N$ is prime; claiming the list must be the first $k$ primes; treating the argument as constructive about the size of the next prime.

?? Which fact does Euclid's proof need about whole numbers above 1?
- Each is a power of 2.
- Each is prime.
- *Each has at least one prime factor.
- Each is odd.
>> If $N > 1$ always has a prime factor, then that factor, not dividing 1, must lie outside the list.

## 5
**Open problems.** Knowing the primes are infinite is the start. The hardest questions concern how they cluster.

- **Twin primes:** are there infinitely many primes $p$ with $p + 2$ also prime? Open. In 2013 Yitang Zhang proved infinitely many pairs of primes lie within a fixed bound, 70 million, of each other. James Maynard (2013) and the Polymath8b collaboration reduced the bound to 246.
- **Primes of the form $n^2 + 1$:** infinitely many? Open (Landau's list of problems).
- **Mersenne primes $2^p - 1$ and Fermat primes:** infinitely many Mersenne primes is conjectured, not proved; only five Fermat primes are known (3, 5, 17, 257, 65537), and it is unknown whether there are any more.
- **Euclid-Mullin sequence:** does it contain every prime? Unknown.

**Landmarks.**

- Euclid (around 300 BC) gave the first proof, in Book IX of the Elements.
- Euler (1737) linked primes to analysis through the product formula and the divergence of the sum of reciprocals of primes.
- Dirichlet (1837) proved there are infinitely many primes in any arithmetic progression with coprime start and step.
- Brun (1919) proved that the sum of the reciprocals of the twin primes converges, in contrast with all primes together, so twin primes are sparse even if infinite.

**Where it is heading.** Finding the next record prime is a computing project, while questions about how primes cluster, such as twin primes, are still not settled. The record primes at last report are Mersenne primes found by volunteers running software from the Great Internet Mersenne Prime Search, and the largest, found in October 2024, has over 41 million digits. For cryptography, a different matter is how to generate large primes quickly and safely; nothing here depends on records.

**Still unknown.** Are there patterns in primes that beat randomness, or do they behave like a random set with the right density (the Cramer model, which predicts many things well but is known to need correction)? The relation between the proof here and quantitative bounds is also open in a loose sense: Euclid's method gives no good estimate of the size of the next prime, and the best known results about gaps between consecutive primes are far from what is conjectured.

?? What did Brun prove in 1919 about twin primes?
- That there are infinitely many.
- That there are none above 100.
- *That the sum of the reciprocals of the twin primes converges.
- That every prime has a twin.
>> Brun's theorem shows twin primes are thin on the ground, though it does not decide whether they are finite.

@@ modular-arithmetic
say: In modular arithmetic numbers wrap round after reaching a fixed size, like hours on a clock, so only the remainder matters.
mixup: Modular arithmetic is not a different kind of number or a rounding trick. It is ordinary arithmetic where you agree to treat two whole numbers as the same when they leave the same remainder, and it respects addition and multiplication exactly. Division is the part that needs care.
real: Carl Friedrich Gauss introduced the congruence notation, and the systematic study of arithmetic with remainders, in his book Disquisitiones Arithmeticae in 1801. Today the final digit of an ISBN-13 book number is a check digit chosen so that a weighted sum of all 13 digits is a multiple of 10, which catches most typing errors.

## 1
What time is it 5 hours after 9 o'clock? Not 14 o'clock: the clock wraps round, and the answer is 2. What day is it 100 days after a Monday? Days wrap round after 7, so you only need the leftover after taking away whole weeks: 100 is 14 weeks and 2 days, so it is a Wednesday.

Nobody finds this strange. When you do sums on a clock, or on the days of the week, you throw away the full laps and keep only where you land. The numbers 2, 14 and 26 all point to the same place on a 12-hour dial, because they differ by whole laps.

**Modular arithmetic** is exactly this, done properly for any size of clock. Choose a size, called the **modulus**. Then you do sums as usual and wrap the answer back into the range from 0 up to one less than the modulus. Only the remainder matters.

?? What is the time 5 hours after 9 o'clock on a 12-hour clock?
- 14
- 4
- 12
- *2
>> $9 + 5 = 14$, and removing one full lap of 12 leaves 2.

## 2
**Definition.** Fix a whole number $n \geq 2$, the modulus. Two integers $a$ and $b$ are **congruent modulo $n$**, written $a \equiv b \pmod n$, if $n$ divides $a - b$. Equivalently, they leave the same remainder on division by $n$. The remainder of $a$ is written $a \bmod n$ and lies from 0 to $n - 1$.

**What makes it work.** If $a \equiv a'$ and $b \equiv b'$ (mod $n$), then $a + b \equiv a' + b'$ and $ab \equiv a'b'$. So you can reduce at any stage of a calculation, not just at the end. The numbers $0, 1, \dots, n-1$ with addition and multiplication wrapped round form a small number system, often written $\mathbb{Z}_n$ or $\mathbb{Z}/n\mathbb{Z}$, which is the simplest example of a ring ([[rings-fields]]).

**What it is not.**

- It is not approximation. Congruence is exact: $17 \equiv 5 \pmod{12}$ is a true statement.
- It is not ordinary division. Dividing needs care: $2 \times 3 \equiv 2 \times 6 \pmod 6$, since both sides are 0, yet cancelling the 2 would give $3 \equiv 6 \pmod 6$, which is false. Cancelling is safe only when the number cancelled shares no factor with the modulus.

**Where you meet it.** Clocks, calendars, barcodes and check digits, hash functions, random number generators, and the codes protecting online payments all work by wrapping numbers around. Computers do it in hardware: a 32-bit integer is arithmetic modulo $2^{32}$, which is why it can overflow and wrap. The function "take the remainder" is a [[function]] from the whole numbers to a small finite set.

**How to think about it.** An expert treats the wrapped numbers as a new world with its own rules, in which questions about huge numbers become questions about small ones. "What is the last digit of $7^{100}$?" is a question mod 10. Inverses, where they exist, are found with [[euclid-gcd]]. And the cases where this world behaves best, when the modulus is prime, lead to [[fermat-little]] and the encryption in [[rsa-maths]] ([[crypto]]).

?? Which of these is true?
- $17 \equiv 5 \pmod{10}$
- *$17 \equiv 5 \pmod{12}$
- $17 \equiv 5 \pmod{7}$
- $17 \equiv 5 \pmod{5}$
>> $17 - 5 = 12$, which 12 divides, so they are congruent modulo 12 (and modulo 2, 3, 4, 6).

## 3
**Worked example 1: clock sums.** Modulo 12: $9 + 5 = 14 \equiv 2$; $3 - 5 = -2 \equiv 10$; $7 \times 5 = 35 \equiv 11$ (since $35 = 2 \times 12 + 11$).

**Worked example 2: last digits.** What is the last digit of $7^{100}$? Work mod 10. Powers of 7: $7, 49 \equiv 9, 9 \times 7 = 63 \equiv 3, 3 \times 7 = 21 \equiv 1$, then it repeats. So $7^1, 7^2, 7^3, 7^4 \equiv 7, 9, 3, 1$ and the cycle has length 4. Since $100 = 4 \times 25$, $7^{100} \equiv 1 \pmod{10}$. The last digit is 1.

**Worked example 3: a check digit.** ISBN-13 numbers have a check digit chosen so that the sum $d_1 + 3d_2 + d_3 + 3d_4 + \dots + 3d_{12} + d_{13}$ is a multiple of 10. Take the book number 9780306406157. Weighted sum: $9 + 3\cdot7 + 8 + 3\cdot0 + 3 + 3\cdot0 + 6 + 3\cdot4 + 0 + 3\cdot6 + 1 + 3\cdot5 + 7$. Compute: $9 + 21 + 8 + 0 + 3 + 0 + 6 + 12 + 0 + 18 + 1 + 15 + 7 = 100$, and $100 \equiv 0 \pmod{10}$, so the number is valid. Now swap two neighbouring digits near the end, giving 9780306406517: the sum becomes 92, since the weights differ, so $92 \equiv 2 \pmod{10}$ and the error is caught. Because the weights alternate between 1 and 3, a swap of neighbouring digits is detected unless the two digits differ by 5, a limitation of this scheme.

**Worked example 4: an inverse.** Mod 26, is there $x$ with $7x \equiv 1$? Yes, $x = 15$, since $7 \times 15 = 105 = 4 \times 26 + 1$. This exists because $\gcd(7, 26) = 1$. There is no inverse of 4 mod 26, because $4x$ is always even and 26 is even, so $4x \equiv 1$ would need an odd number equal to an even one plus a multiple of 26.

**Rule of thumb.** The element $a$ has an inverse mod $n$ if and only if $\gcd(a, n) = 1$. If $n$ is prime, every non-zero element has one, and $\mathbb{Z}_n$ is a field.

**A table to try.** Multiplication mod 5:

| × | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 |
| 2 | 2 | 4 | 1 | 3 |
| 3 | 3 | 1 | 4 | 2 |
| 4 | 4 | 3 | 2 | 1 |

Each row contains every non-zero value exactly once, so every element has an inverse: $2 \times 3 \equiv 1$ and $4 \times 4 \equiv 1$.

?? Why is there no number $x$ with $4x \equiv 1 \pmod{26}$?
- Because 26 is too large.
- Because 4 is not prime.
- *Because $\gcd(4, 26) = 2$, not 1, so $4x$ is always even and cannot be 1 more than a multiple of 26.
- Because inverses exist only mod 5.
>> An inverse mod $n$ exists exactly when the number and $n$ are coprime.

## 4
**Under the hood (specialist).** **Formal setting.** Congruence mod $n$ is an equivalence relation on $\mathbb{Z}$; its classes are the **residue classes** $[0], \dots, [n-1]$. Addition and multiplication of classes are well defined, giving the ring $\mathbb{Z}/n\mathbb{Z}$.

**Units.** $[a]$ is invertible iff $\gcd(a, n) = 1$. The number of invertible classes is Euler's totient $\varphi(n)$. For prime $p$, $\varphi(p) = p - 1$ and $\mathbb{Z}/p\mathbb{Z}$ is a field; the invertible classes form a cyclic group of order $p - 1$ (existence of primitive roots, Gauss).

**Chinese remainder theorem.** If $m$ and $n$ are coprime, then the system $x \equiv a \pmod m$, $x \equiv b \pmod n$ has a solution, unique modulo $mn$. So arithmetic mod $mn$ splits into arithmetic mod $m$ and mod $n$. Example: $x \equiv 2 \pmod 3$ and $x \equiv 3 \pmod 5$ gives $x \equiv 8 \pmod{15}$. This is used to speed up decryption in RSA.

**Computing.**

```python
a, b, n = 7, 100, 10
print(pow(a, b, n))        # 1, fast modular exponentiation
print(pow(7, -1, 26))      # 15, modular inverse (Python 3.8 and later)
print(-3 % 12)             # 9: Python's % gives a result in 0..n-1
```

`pow(a, b, n)` uses square-and-multiply: it needs about $\log_2 b$ squarings, so a 2,048-bit exponent takes a couple of thousand modular multiplications, not $2^{2048}$ steps. Reducing at every step keeps the numbers small.

**Pitfalls.**

- In C, Java and many languages, `-3 % 12` is $-3$, not 9; the sign of the result follows the dividend. Python's differs.
- Fixed-width integers wrap silently mod $2^{32}$ or $2^{64}$, which has caused real software bugs.
- Division only works when the divisor is invertible. Cancelling a common factor with the modulus is invalid.
- Using a non-prime modulus where a field is assumed.

**Hashing and generators.** Hash tables compute `hash(key) % size`. Linear congruential generators produce pseudo-random numbers by $x_{k+1} = (a x_k + c) \bmod m$; they are fast but not secure.

**Where AI meets it.** Modular addition has become a favourite small test problem in machine-learning research. Power and colleagues (2022) trained small networks on tasks such as addition modulo a prime and observed "grokking": the network first memorises the training examples and only much later, after long further training, starts to get unseen examples right. Nanda and colleagues (2023) then opened up a small transformer trained on modular addition and found it had learned a Fourier-based method: it maps numbers to angles, using sines and cosines at a few key frequencies, and uses trigonometric identities so that adding numbers becomes rotating around a circle, a clear case of [[interpretability]]. The tie is that the task is small and exactly checkable, which makes it a good laboratory. It would be wrong to read it as showing that large language models do arithmetic this way.

?? Why does `pow(a, b, n)` stay fast for a 2,048-bit exponent?
- It uses a stored table of answers.
- It guesses and then checks.
- *Square-and-multiply needs only about as many multiplications as the exponent has bits, and reducing mod $n$ at each step keeps numbers small.
- It ignores most of the exponent.
>> The work grows with the number of bits of the exponent, not with the exponent's value.

## 5
**Open problems.** Many open questions about arithmetic with remainders become hard when we ask about primes in residue classes, about the least prime in an arithmetic progression, or about the distribution of values of functions mod $n$. Linnik's theorem says the least prime in the progression $a + nd$ is at most a fixed power of $d$; the best known exponent is still far above the value, close to 1, that is conjectured. The generalised Riemann hypothesis would give far sharper bounds.

**Landmarks.**

- Gauss (1801) introduced the congruence notation and organised number theory around it in the Disquisitiones Arithmeticae.
- Rivest, Shamir and Adleman (1977, published 1978) built a public-key encryption method on arithmetic modulo a product of two primes ([[rsa-maths]]).
- Diffie and Hellman (1976) proposed key exchange based on exponentiation modulo a prime, whose security rests on the difficulty of reversing it, the discrete logarithm problem.
- Power and colleagues (2022) and Nanda and colleagues (2023) used modular addition as a test case for understanding how networks learn.

**Where it is heading.** Modular arithmetic is central to designing encryption that will resist future computers, and that design work is still active. Shor's algorithm (1994) would break encryption based on factoring and discrete logarithms on a large quantum computer ([[shor]]). In response, standards bodies have chosen new schemes: in 2024 NIST published its first post-quantum standards, the main two of which rest on arithmetic modulo a small prime in structured lattices rather than modulo large products of primes ([[pqc]]). Also active are fast hardware for modular multiplication and efficient arithmetic for privacy techniques such as homomorphic encryption.

**Still unknown.** Whether factoring and discrete logarithms are truly hard for ordinary computers is not proved; the whole of public-key cryptography rests on belief, not proof ([[complexity]]). Whether the new lattice-based schemes will stay secure against future attacks is also an open matter, since some earlier candidates were broken. And how far the circle-based way a small network adds mod $n$ tells us about how larger models compute is unclear.

?? What was the point of NIST's 2024 post-quantum standards in relation to modular arithmetic?
- They banned arithmetic modulo primes.
- *They moved to schemes that resist Shor's algorithm, using different modular problems, built on lattices, instead of factoring.
- They proved factoring is easy.
- They made RSA faster.
>> Shor's algorithm breaks factoring and discrete logarithms, so new standards use problems believed to resist quantum attack.

@@ fermat-little
say: If p is a prime and a is not a multiple of p, then a raised to the power p minus 1 leaves remainder 1 when divided by p.
mixup: The theorem does not say the converse. If a number n passes the test a to the power n minus 1 leaving remainder 1, n might still be composite. Rare composites that pass for many bases are called Carmichael numbers, and 561 is the smallest.
real: Pierre de Fermat stated the result in a letter in 1640, without proof. Leonhard Euler published the first proof in 1736, and in 1763 gave the generalisation, now called Euler's theorem, on which the RSA encryption method later relied.

## 1
Take the prime 7 and the number 3. Keep multiplying by 3 and keep only the remainder after dividing by 7. You get 3, then 9 which leaves 2, then 6, then 18 which leaves 4, then 12 which leaves 5, then 15 which leaves 1. After six steps you are back at 1, and the first six values 3, 2, 6, 4, 5, 1 are all different: you have visited every non-zero remainder exactly once.

Try 2 with the prime 7: 2, 4, 1, then repeat. After 3 steps it returns to 1. That is a shorter loop, but 3 divides 6, so after 6 steps it is back at 1 too.

Whatever starting number you choose (not a multiple of 7), the remainders go round a loop and come back to 1 after a number of steps that fits evenly into 6, one less than the prime. So after exactly 6 steps you are always at 1. This is a small case of **Fermat's little theorem**.

?? Starting with 3 and multiplying by 3 each time modulo 7, when do you first return to 1?
- After 3 steps.
- After 7 steps.
- *After 6 steps.
- Never.
>> The remainders are 3, 2, 6, 4, 5, 1, so $3^6$ leaves remainder 1 on division by 7.

## 2
**Theorem (Fermat's little theorem).** If $p$ is a prime and $a$ is an integer not divisible by $p$, then
$$a^{p-1} \equiv 1 \pmod p.$$
An equivalent form, valid for every integer $a$, is $a^p \equiv a \pmod p$.

**What it says.** Powers of a number repeat neatly when you keep only remainders, and after $p - 1$ steps the pattern is always back at 1. It is a statement about [[modular-arithmetic]] with a prime modulus ([[primes]]).

**What it does not say.**

- It is not Fermat's last theorem (about $x^n + y^n = z^n$), which is a different and much harder result proved by Andrew Wiles in 1995.
- It does not apply when $p$ divides $a$: then $a^{p-1} \equiv 0$.
- Its converse is false. If $a^{n-1} \equiv 1 \pmod n$ for one $a$, the number $n$ may be composite. For example $2^{340} \equiv 1 \pmod{341}$ although $341 = 11 \times 31$.

**Why it is useful.**

1. **Huge powers become small.** To find $3^{1000} \bmod 7$, note $3^6 \equiv 1$, so reduce the exponent mod 6: $1000 = 6 \times 166 + 4$, so the answer is $3^4 = 81 \equiv 4$.
2. **Inverses.** Rearranging gives $a \cdot a^{p-2} \equiv 1$, so $a^{p-2}$ is the inverse of $a$ modulo $p$.
3. **A quick test for primes.** If $a^{n-1} \not\equiv 1 \pmod n$ for some $a$ coprime to $n$, then $n$ is certainly composite. Software that tests whether a huge number is prime often uses this idea as a first check. It appears in university number theory courses and in the RSA method ([[rsa-maths]]).

**How to think about it.** An expert pictures multiplication by $a$ as a shuffle of the non-zero remainders: nothing is lost or repeated, because $a$ has an inverse. Multiplying all of them together on both sides then forces $a^{p-1}$ to be 1. The proof uses that a prime dividing a product divides one of the factors ([[unique-factorisation]]). Euler's generalisation to any modulus replaces $p - 1$ by the number of units, and that is what makes RSA decryption work.

?? What is the remainder of $3^{1000}$ when divided by 7?
- 1
- 3
- *4
- 6
>> Since $3^6 \equiv 1 \pmod 7$ and $1000 \equiv 4 \pmod 6$, the answer is $3^4 = 81 \equiv 4$.

## 3
**Worked example 1: all the powers mod 7.** Here is $a^k \bmod 7$ for $k = 1, \dots, 6$:

| a | k=1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 2 | 2 | 4 | 1 | 2 | 4 | 1 |
| 3 | 3 | 2 | 6 | 4 | 5 | 1 |
| 4 | 4 | 2 | 1 | 4 | 2 | 1 |
| 5 | 5 | 4 | 6 | 2 | 3 | 1 |
| 6 | 6 | 1 | 6 | 1 | 6 | 1 |

The last column is all 1s, as the theorem says.

**Proof, by hand, for $p = 7$, $a = 3$.** Multiply each of 1, 2, 3, 4, 5, 6 by 3: you get 3, 6, 9, 12, 15, 18, with remainders 3, 6, 2, 5, 1, 4. That is the same set $\{1, \dots, 6\}$ in a different order. Multiplying the original numbers together gives $6! = 720$; multiplying the shuffled ones gives $3^6 \cdot 6!$. They have the same remainder, so $6! \equiv 3^6 \cdot 6! \pmod 7$. Since 7 is prime and does not divide $6!$, we can cancel $6!$ and get $3^6 \equiv 1$. The same argument works for any prime and any $a$ not a multiple of it.

**Worked example 2: using it as a test.** Is 91 prime? Try base 3 with $91 - 1 = 90$. We compute $3^{90} \bmod 91$. Since $91 = 7 \times 13$, work mod 7 and mod 13. Mod 7: $3^6 \equiv 1$ and $90 = 6 \times 15$, so $3^{90} \equiv 1$. Mod 13: $3^{12} \equiv 1$ by the theorem, and $90 = 12 \times 7 + 6$, so $3^{90} \equiv 3^6 = 729 = 13 \times 56 + 1 \equiv 1$. So $3^{90} \equiv 1 \pmod{91}$: 91 passes this test even though it is composite. Bases may fool the test; try base 2: $2^{90} \bmod 91$. Mod 7: $2^3 \equiv 1$, $90 = 3 \times 30$, so 1. Mod 13: $2^{12} \equiv 1$, so $2^{90} \equiv 2^6 = 64 \equiv 12$. So $2^{90} \not\equiv 1 \pmod{91}$, and 91 is exposed as composite.

**Worked example 3: a famous pseudoprime.** $341 = 11 \times 31$ passes the test for base 2 ($2^{340} \equiv 1 \pmod{341}$) but fails for base 3, where $3^{340} \equiv 56$.

?? Why does one passing base not prove that $n$ is prime?
- Because the theorem is false.
- Because the test is too slow.
- *Because the theorem only goes one way: composites exist, such as 341 for base 2, that still give remainder 1.
- Because bases must be prime.
>> Fermat's theorem says primes pass; it does not say that everything which passes is prime.

## 4
**Under the hood (specialist).** **Statement and conditions.** For a prime $p$ and integer $a$ with $p \nmid a$, $a^{p-1} \equiv 1 \pmod p$. The condition $p \nmid a$ is needed, and $p$ must be prime: for $p = 6$ and $a = 2$, $2^5 = 32 \equiv 2$.

**Proof (via cancellation).** The map $x \mapsto ax$ permutes the non-zero residues mod $p$, because $a$ is invertible. Multiply all residues: $(p-1)! \equiv a^{p-1}(p-1)!$, and $(p-1)!$ is coprime to $p$ because $p$ is prime and each factor is smaller than $p$ (this step uses that a prime dividing a product divides a factor, [[unique-factorisation]]). Cancel. An alternative is Lagrange's theorem: the invertible classes form a group of order $p - 1$, so every element's order divides $p - 1$ ([[groups]]).

**Euler's theorem.** For any $n \geq 2$ and $a$ coprime to $n$, $a^{\varphi(n)} \equiv 1 \pmod n$, where $\varphi(n)$ counts the numbers in $1, \dots, n$ coprime to $n$. For $n = pq$ with $p, q$ distinct primes, $\varphi(n) = (p-1)(q-1)$.

**Primality testing.**

| Test | Idea | Weakness or strength |
|---|---|---|
| Fermat test | Check $a^{n-1} \equiv 1 \pmod n$ for random $a$ | Fooled by Carmichael numbers |
| Miller-Rabin (Miller 1976, Rabin 1980) | Also check square roots of 1 along the way | Each random base wrongly passes a composite with probability at most $\frac14$ |
| AKS (Agrawal, Kayal and Saxena, 2002) | Polynomial identity modulo $n$ | Deterministic and polynomial time, but slower in practice |

A **Carmichael number** is a composite $n$ with $a^{n-1} \equiv 1 \pmod n$ for every $a$ coprime to $n$. The smallest is $561 = 3 \times 11 \times 17$. Alford, Granville and Pomerance (1994) proved there are infinitely many, so the plain Fermat test can never be made safe by choosing more bases.

```python
import random

def fermat_test(n, rounds=20):
    if n < 4:
        return n in (2, 3)
    for _ in range(rounds):
        a = random.randrange(2, n - 1)
        if pow(a, n - 1, n) != 1:
            return False            # certainly composite
    return True                     # probably prime (but see 561)

print(fermat_test(341), fermat_test(561), fermat_test(1000003))
```

For 561 this usually returns `False`, because about 43 per cent of bases share a factor with $561 = 3 \times 11 \times 17$ and expose it. The danger is a Carmichael number whose prime factors are all large, where almost every base is coprime to it and passes. Production code uses Miller-Rabin with enough rounds, plus fixed sets of bases for small ranges.

**Failure modes.** Using the Fermat test alone in security-sensitive key generation; forgetting the coprimality condition in Euler's theorem; reducing exponents mod $p$ instead of mod $p - 1$ (a common slip: exponents live mod $p - 1$, bases mod $p$).

?? What mistake is common when simplifying $a^k \bmod p$ using Fermat's little theorem?
- Reducing the base modulo $p$.
- *Reducing the exponent modulo $p$ instead of modulo $p - 1$.
- Checking that $a$ is not a multiple of $p$.
- Writing the answer as a remainder below $p$.
>> The exponent cycles with period dividing $p - 1$, while the base is reduced modulo $p$.

## 5
**Open problems.** Why do some bases and some composites cause pseudoprimes, and how rare are they? The count of Carmichael numbers up to $x$ is known to grow faster than a fixed power of $x$ (Alford, Granville and Pomerance, 1994), but the exact growth is not known. Whether a deterministic primality test can be made both provably polynomial and fast enough to replace randomised ones in practice is also still open to improvement.

**Landmarks.**

- Fermat (1640) stated the theorem in a letter, with no proof given.
- Euler (1736) published the first proof, and gave the general form in 1763.
- Rivest, Shamir and Adleman (1977) used Euler's theorem to show decryption in RSA undoes encryption ([[rsa-maths]]).
- Agrawal, Kayal and Saxena (2002) gave the first deterministic polynomial-time primality test, a result by two students and their supervisor, built on a polynomial version of Fermat's theorem: $(x + a)^n \equiv x^n + a \pmod n$ for a prime $n$.

**Where it is heading.** Better primality tests build on it, and the same ideas are being adapted to cryptography that must withstand quantum computers. The core insight, that exponentiation in a finite group cycles with a period dividing the group order, is behind both discrete-logarithm cryptography and its quantum break ([[shor]]). New schemes replace it with other structures ([[pqc]]), but fast modular exponentiation and its relatives remain central to implementations.

**Still unknown.** Is there a fast deterministic test that is also practical for numbers with thousands of digits? Are there simple, efficient methods to generate provable primes of cryptographic size? And, in the other direction, is factoring as hard as it seems, a question which the theorem cannot answer, though it sits close to it ([[complexity]])?

?? What did Alford, Granville and Pomerance prove in 1994?
- That there are no Carmichael numbers.
- That Fermat's little theorem is false for composites.
- *That there are infinitely many Carmichael numbers.
- That every composite is a Carmichael number.
>> Infinitely many composites fool the Fermat test for all coprime bases, so the plain test cannot be fixed by adding more bases.

@@ rsa-maths
say: RSA picks two huge primes, publishes their product, and relies on the fact that multiplying is easy while finding the factors is believed to be very hard.
mixup: RSA is not proved unbreakable. Its security rests on the belief that factoring huge numbers is hard, and that belief is unproved. Also, textbook RSA with no padding is insecure; real systems add careful padding.
real: Ron Rivest, Adi Shamir and Leonard Adleman published RSA in 1978, after announcing it in 1977. Clifford Cocks, at the British government's GCHQ, had found an equivalent method in 1973, but it was kept secret until 1997. The RSA-250 challenge number, with 829 bits, was factored in 2020 by a team of researchers using large computing resources.

## 1
Imagine a padlock that anyone can snap shut, but only you can open. You give out thousands of open padlocks for free. A friend you have never met takes one, puts a message in a box, and clicks the padlock shut. Nobody who intercepts the box can open it, not even your friend. Only you have the key.

RSA is the mathematical version of that padlock. Your "open padlock" is a public number anyone can use to scramble a message. Your key is a private number, and only it reverses the scrambling. You never have to meet your friend or share a secret beforehand.

The trick is a one-way street. Multiplying two enormous primes together takes a computer a moment. Taking the product and recovering the two primes is, as far as anyone knows, ruinously slow. The product is public; the two primes are your secret.

?? Why can strangers send you a secret without ever meeting you?
- Because the message is hidden in a secret language.
- *Because the public number lets anyone lock a message, while only your private key can open it.
- Because both sides share a password in advance.
- Because the message is sent twice.
>> Locking uses the public number, and reversing it needs the private factors, which only you know.

## 2
**What RSA is.** RSA is a **public-key** (asymmetric) encryption and signature method. You choose two large primes $p$ and $q$ and publish their product $n = pq$ together with a number $e$. These make up your **public key**. You keep a number $d$, computed from $p$ and $q$, as your **private key**. Anyone can encrypt a message $m$ (a number below $n$) as $c = m^e \bmod n$. Only the holder of $d$ can recover it with $m = c^d \bmod n$.

**Why it matters.** RSA is one of the methods that has protected web connections and signed messages, and it is taught as a showcase of pure maths used in daily life. It rests on three older ideas: that numbers factor into primes in only one way ([[unique-factorisation]]), the arithmetic of remainders ([[modular-arithmetic]]), and Fermat's little theorem and its generalisation ([[fermat-little]]).

**What it is not.**

- It is not proved secure. Its safety rests on factoring being believed hard, not proved hard ([[complexity]]).
- It is not usually used to encrypt long messages. In practice it protects a short secret key, and a fast symmetric cipher encrypts the bulk of the data.
- It is not the same as hashing or as a password.

**Where it appears.** Secure web pages, software update signatures, and email signing have all used it, though newer systems increasingly use elliptic curves ([[crypto]]).

**How to think about it.** An expert sees a trapdoor: a function that is easy to compute forwards ($m \mapsto m^e \bmod n$) and hard to reverse unless you know a secret ($p$ and $q$). The secret lets you compute $d$, the number that undoes raising to the $e$. Knowing $n$ alone does not give you that. So the whole scheme is a bet on one asymmetry: multiplying is cheap, factoring is expensive. Making large primes needs primes to be plentiful ([[infinitely-many-primes]]) and testable ([[primes]]), and the inverse needs [[euclid-gcd]].

?? Which part of RSA is public?
- The primes $p$ and $q$.
- The private key $d$.
- *The product $n = pq$ and the number $e$.
- Nothing is public.
>> Anyone can encrypt with $(n, e)$; keeping $p$, $q$ and $d$ secret is what protects the message.

## 3
**Worked example with tiny numbers.** (Real keys have primes of hundreds of digits.)

1. **Choose primes:** $p = 61$, $q = 53$.
2. **Public modulus:** $n = pq = 3233$.
3. **Totient:** $\varphi(n) = (p - 1)(q - 1) = 60 \times 52 = 3120$.
4. **Choose $e$:** a number coprime to 3120. Take $e = 17$. (Check $\gcd(17, 3120) = 1$.)
5. **Compute $d$:** the inverse of $e$ modulo 3120, found by Euclid's algorithm. $d = 2753$, since $17 \times 2753 = 46801 = 15 \times 3120 + 1$.

Public key: $(n, e) = (3233, 17)$. Private key: $d = 2753$.

**Encrypt $m = 65$.** $c = 65^{17} \bmod 3233$. Compute by repeated squaring: the result is $c = 2790$.

**Decrypt.** $m = 2790^{2753} \bmod 3233 = 65$. We get the original message back.

You can check these with a computer: $65^{17} \equiv 2790$ and $2790^{2753} \equiv 65 \pmod{3233}$, and $17 \times 2753 \equiv 1 \pmod{3120}$.

**Why decryption works.** Since $ed \equiv 1 \pmod{\varphi(n)}$, we can write $ed = 1 + k\varphi(n)$. Then $m^{ed} = m \cdot (m^{\varphi(n)})^k$. By Euler's theorem, if $m$ is coprime to $n$ then $m^{\varphi(n)} \equiv 1$, so $m^{ed} \equiv m$. (If $m$ shares a factor with $n$, checking mod $p$ and mod $q$ separately still gives $m^{ed} \equiv m$, by Fermat's little theorem on each prime.)

**Why an attacker is stuck.** The attacker sees $n = 3233$, $e = 17$ and $c = 2790$. To get $d$ they need $\varphi(n) = 3120$, which is easy once you know that $3233 = 61 \times 53$. A number as small as 3233 anyone can factor by hand in seconds. With $n$ of 617 digits (2,048 bits), no known method on ordinary computers can.

**Quick sizes.** In a real key $p$ and $q$ each have about 1,024 bits, so $n$ has 2,048 bits. Public $e$ is commonly 65537, $2^{16} + 1$, which makes encryption fast.

?? In the example, what does an attacker need to compute $d$?
- Only $n$ and $e$, by simple arithmetic.
- *The totient, which needs the factors $p$ and $q$ of $n$.
- The message $m$.
- Nothing, since $d$ is public.
>> $d$ is the inverse of $e$ modulo $(p-1)(q-1)$, so without the factors the attacker cannot form that modulus.

## 4
**Under the hood (specialist).** **Key generation.** Pick random primes $p \neq q$ of equal bit length (tested with Miller-Rabin, [[primes]]). Set $n = pq$ and $\lambda = \operatorname{lcm}(p-1, q-1)$ (or $\varphi(n)$). Choose $e$ with $\gcd(e, \lambda) = 1$, often 65537. Compute $d \equiv e^{-1} \pmod \lambda$ using extended Euclid ([[euclid-gcd]]).

**Correctness theorem.** For every $m$ with $0 \leq m < n$, $(m^e)^d \equiv m \pmod n$. The proof checks it modulo $p$ and modulo $q$ and combines the results by the Chinese remainder theorem. Modulo $p$: if $p \mid m$ both sides are 0; otherwise $m^{p-1} \equiv 1$ by [[fermat-little]] and $ed \equiv 1 \pmod{p-1}$.

```python
from math import gcd

p, q, e = 61, 53, 17
n, phi = p * q, (p - 1) * (q - 1)
assert gcd(e, phi) == 1
d = pow(e, -1, phi)                 # 2753
m = 65
c = pow(m, e, n)                    # 2790
print(c, pow(c, d, n))              # 2790 65
```

**Security and attacks.**

- **Factoring** $n$ breaks it. The best classical method, the general number field sieve, takes sub-exponential time. RSA-250 (829 bits) was factored in 2020 (Boudot, Gaudry, Guillevic, Heninger, Thome and Zimmermann). Recommended key sizes today start at 2,048 bits.
- **Textbook RSA is unsafe.** It is deterministic (the same message gives the same ciphertext), multiplicative ($(m_1 m_2)^e = m_1^e m_2^e$), and fails for tiny messages with tiny $e$. Real systems pad with randomness: OAEP for encryption (Bellare and Rogaway, 1994) and PSS for signatures.
- **Implementation attacks.** Timing and power measurements can leak $d$, and bad random numbers can give two keys a shared prime, which a gcd computation then reveals; studies of the public internet found such keys in 2012.
- **Small private exponent or related primes** can be broken by lattice methods.

**Costs.** One 2,048-bit private-key operation takes about a millisecond on a laptop; using the Chinese remainder theorem speeds decryption about fourfold. RSA is therefore used to protect a symmetric key.

**Quantum threat.** Shor (1994) described an algorithm that factors in polynomial time on a quantum computer, which would break RSA outright ([[shor]]). Present quantum machines are far too small and error-prone for 2,048-bit numbers.

The analogy with a padlock is loose in one respect: a padlock can be picked, but RSA with correct padding has no known shortcut; its weakness is the unproved assumption that factoring is hard, and that the RSA problem itself (computing $e$th roots mod $n$) is as hard as factoring, which is also not proved.

?? Why is textbook RSA with no padding unsafe?
- Because the primes are too small.
- *Because it is deterministic and structured, so equal messages give equal ciphertexts and attackers can exploit its algebra.
- Because it uses Fermat's little theorem.
- Because it needs a quantum computer.
>> Randomised padding such as OAEP removes these patterns, and is part of every real use.

## 5
**Open problems.** Is factoring hard? The decision form of the problem is in both NP and co-NP, so it is not expected to be NP-complete, and nobody has either found a fast classical method or proved that none exists ([[complexity]]). Is the RSA problem (taking $e$th roots mod $n$ without the factors) as hard as factoring? That is not proved, and there are results suggesting that certain kinds of reduction cannot show it (Boneh and Venkatesan, 1998, showed that for a small public exponent, any reduction from factoring to breaking RSA that uses only algebraic operations on the numbers could be turned into an efficient factoring algorithm, so such a reduction is unlikely to exist).

**Landmarks.**

- Diffie and Hellman (1976) proposed public-key cryptography as an idea.
- Rivest, Shamir and Adleman (1978) gave the first practical way to do both encryption and signatures.
- Cocks (1973, secret until 1997) found the same idea at GCHQ; James Ellis had proposed the concept there earlier.
- Shor (1994) showed that quantum computers could factor efficiently.
- NIST (2024) published its first post-quantum standards, ML-KEM, ML-DSA and SLH-DSA (FIPS 203, 204 and 205), to replace RSA and similar schemes for new systems ([[pqc]]).

**Where it is heading.** Quantum computers could break RSA in principle, so organisations are moving to other schemes, and exactly when that threat becomes real is debated. Estimates for the number of qubits needed have fallen over the years, but a machine able to run the algorithm on 2,048-bit keys does not exist yet. Many organisations plan hybrid systems that combine RSA or elliptic curves with a post-quantum scheme during the move. Also debated is "harvest now, decrypt later": recorded encrypted traffic could be read in future if the secrets it protects stay sensitive for decades.

**Still unknown.** Whether factoring is in P on a classical computer; when, if ever, a large fault-tolerant quantum computer will exist; and whether the lattice-based replacements will hold, since no such scheme has been tested as long as RSA has. Cryptographic security is always conditional on assumptions of this kind ([[crypto]]).

?? What is the main reason organisations are moving away from RSA for new systems?
- RSA has been proved insecure.
- *A large quantum computer running Shor's algorithm could factor the modulus, even though none exists yet.
- It cannot encrypt text.
- It needs too few primes.
>> Shor's algorithm would defeat factoring-based security, and data may need protection for years.

