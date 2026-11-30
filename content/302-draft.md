@@ sat
say: A SAT solver takes a logic formula built from yes-or-no variables and either finds settings that make it true or proves that none exist, even with millions of variables.
mixup: SAT is not easy because modern solvers are fast, and it is not hopeless because it is NP-complete. Worst-case inputs are brutal, but the formulas from real chips, software and puzzles have structure that solvers exploit. The proof that none exists is as important as finding an answer.
real: In 2016 Marijn Heule, Oliver Kullmann and Victor Marek used a SAT solver to answer a question about the whole numbers: can the numbers 1 to $n$ be coloured red or blue so that no whole-number right triangle (a, b, c with a squared plus b squared equal to c squared) has all three sides the same colour? They showed it can be done up to 7,824 but not for 7,825. The proof the solver produced was about 200 terabytes, the largest proof of a maths result at the time.
 
## 1
You are planning a party and each guest has conditions. "Ana comes only if Ben comes." "Ben won't come if Carl comes." "At least one of Ana and Dev must come." Now: who can you invite so that everyone's conditions are met?

With three or four guests you can work it out in your head. With thirty guests and hundreds of conditions, your head gives up. Every guest is a yes-or-no switch, and the number of ways to set thirty switches is over a billion.

A **SAT solver** is a program that does this for you. You give it the conditions, and it either returns a setting of the switches that meets all of them, or tells you that no setting can. The remarkable part is that modern solvers handle problems with millions of switches, such as checking a computer chip's design, by being clever about which switches to try and by never repeating a mistake.

?? What does a SAT solver return?
- The best possible guest list.
- *A setting of the yes-or-no switches that meets every condition, or a proof that none exists.
- Only the number of guests.
- A random guess.
>> It decides whether the conditions can all be met at the same time, and shows how if they can.

## 2
**SAT** is short for **satisfiability**: given a formula of [[propositional|propositional logic]], can its variables be set to true or false so that the whole formula is true? Solvers expect the formula in **conjunctive normal form (CNF)**: a list of **clauses**, each a set of **literals** (a variable or its negation) joined by "or". The formula is true when every clause has at least one true literal.

Example: $(a \lor b) \land (\lnot a \lor c)$ means "a or b" and "if a then c".

**Where you meet it.** Chip makers check designs with it ([[verification]]); package managers use it to decide which versions of software can be installed together; planners, schedulers and puzzle solvers translate into it; security researchers use it to analyse programs.

**What it is not.**

- Not fast in the worst case. SAT was the first problem proved NP-complete (Cook, 1971), so no method is known that is quick on every formula ([[complexity]]).
- Not a method of learning from data. It is exact: the answer is either a certificate you can check or a proof that none exists.
- Not the same as [[csp|constraint solving]] in general, though every constraint problem on finite domains can be written as SAT.

**How to think about it.** A SAT solver is [[backtracking]] with two big upgrades. First, **unit propagation** ([[propagation]]): when a clause has only one undecided literal left, that literal is forced, and this cascades. Second, **clause learning**: when the solver hits a contradiction, it works out *why* and records a new clause, so it never walks into that trap again. Add smart choice of variables and fast data structures, and a method that was hopeless in theory works for real problems. Because so many problems turn into SAT, one excellent engine serves them all.

?? What is a clause in a CNF formula?
- A single variable.
- *A set of literals joined by "or", which must have at least one true literal.
- A list of solutions.
- The final answer.
>> The formula is true exactly when every clause has at least one true literal.

## 3
**Unit propagation by hand.** The formula, four clauses over variables $a$, $b$, $c$:

1. $\lnot c$
2. $\lnot a \lor c$
3. $a \lor b$
4. $\lnot b \lor \lnot c$

**Solve without any guess.**

- Clause 1 has one literal: $c$ must be false.
- Clause 2: $c$ is false, so $\lnot a$ must be true, and **$a$ is false**.
- Clause 3: $a$ is false, so $b$ must be true.
- Clause 4: $c$ is false, so $\lnot c$ is true and the clause holds.

Result: $a = $ false, $b = $ true, $c = $ false. All four clauses are true.

**A case that needs a guess and a backtrack.** Five clauses over $a, b, c, d$:

1. $a \lor b$
2. $\lnot a \lor c$
3. $\lnot b \lor c$
4. $\lnot a \lor \lnot c$
5. $\lnot c \lor \lnot d$

Nothing is forced to begin with. **Guess $a$ = true.** Clause 2 forces $c$ true. Clause 4 then needs $\lnot c$, but $c$ is true: **conflict**. The reason: guessing $a$ true leads to a contradiction, so a **learned clause** is $\lnot a$ ("a must be false").

Now $a$ is false. Clause 1 forces $b$ true. Clause 3 forces $c$ true. Clause 5 forces $d$ false. Check each clause: all hold. Solution: $a = F$, $b = T$, $c = T$, $d = F$.

**Size of the space.** With $n$ variables there are $2^n$ settings. For $n = 300$, that is about $2 \times 10^{90}$, far more than the number of atoms in the observable universe (around $10^{80}$). Solvers handle formulas with this many variables because propagation and learning cut the search drastically.

?? In the second formula, why does guessing a = true fail?
- Clause 1 is violated.
- *It forces c to be true by clause 2 and false by clause 4, which is a contradiction.
- Variable d is missing.
- It is always wrong to guess.
>> Two clauses require opposite values for c once a is true.

## 4
A tiny but real solver, with unit propagation and backtracking (DPLL, Davis, Putnam, Logemann and Loveland, 1962). Literals are non-zero integers; $-3$ means "not variable 3".

```python
def dpll(clauses, assign=None):
    assign = dict(assign or {})
    while True:                                      # unit propagation
        unit = None
        for c in clauses:
            if any(assign.get(abs(l)) == (l > 0) for l in c):
                continue                             # clause already satisfied
            free = [l for l in c if abs(l) not in assign]
            if not free:
                return None                          # every literal false: conflict
            if len(free) == 1:
                unit = free[0]
        if unit is None:
            break
        assign[abs(unit)] = unit > 0
    free_vars = {abs(l) for c in clauses for l in c} - set(assign)
    if not free_vars:
        return assign
    v = min(free_vars)
    for value in (True, False):                      # decide, then backtrack
        result = dpll(clauses, {**assign, v: value})
        if result is not None:
            return result
    return None

# a=1, b=2, c=3, d=4 for the second example above
print(dpll([ [1, 2], [-1, 3], [-2, 3], [-1, -3], [-3, -4] ]))
```

Real solvers use **CDCL** (conflict-driven clause learning): GRASP (Marques-Silva and Sakallah, 1996) and Chaff (Moskewicz and colleagues, 2001) added learning, **watched literals** (so that propagation touches only a few clauses per assignment), activity-based variable choice (VSIDS), restarts and clause deletion.

**Tools.**

| Tool | Notes |
|---|---|
| MiniSat (Een and Sorensson, 2003) | Small, a long-standing reference |
| CaDiCaL, Kissat (Biere) | Top performers in recent competitions |
| Glucose | Clause-quality management |
| PySAT | Python interface (`Glucose3().add_clause([1, 2])`, `solve()`, `get_model()`) |
| Z3, cvc5 | SMT solvers: SAT plus arithmetic, arrays and more |

**Practical points.**

- **Encoding matters.** The same problem written two ways can differ by orders of magnitude in time. Compact encodings of "exactly one of these" or "at most k of these" are well studied.
- **Proofs.** Solvers can output a proof of unsatisfiability in the DRAT format, which a separate, simpler checker verifies, so you need not trust the big solver.
- **Debugging.** Use random restarts and different seeds; run time that varies hugely between seeds suggests heavy-tailed behaviour.

?? What do watched literals accomplish in a CDCL solver?
- They print the answer.
- *They let propagation examine only a few clauses when a variable is set, which speeds up the main loop.
- They choose the variable order.
- They delete learned clauses.
>> Unit propagation is the inner loop; watching two literals per clause makes it cheap.

## 5
**Landmarks.** Cook (1971) proved SAT is NP-complete. DPLL (1960 and 1962) gave the first practical search. CDCL (GRASP, 1996; Chaff, 2001) made industrial problems solvable. Annual SAT competitions since 2002 have driven steady gains.

**Big results by solvers.** Heule, Kullmann and Marek (2016) settled the Boolean Pythagorean triples problem, with a proof of about 200 terabytes that was verified by an independent checker. Heule (2018) went on to prove that the fifth Schur number is 160, with a proof of about two petabytes. These show both the power of SAT and a puzzle: results certified by a machine but too big for any person to read.

**Learning and SAT.** Selsam and colleagues (2019) trained NeuroSAT to predict whether small formulas were satisfiable, and to find solutions, learning from nothing but the clauses. It did not match the best solvers. Ye and colleagues (2023) proposed SATLM: let a language model translate a reasoning problem into logical form and hand the logic to a solver, which gave more reliable reasoning than the model's own chain of thought on several benchmarks. This pattern, a language model for translation and a solver for correctness, is spreading ([[theorem-proving]], [[verification]]).

**Theory versus practice.** Why do solvers work on formulas with millions of variables when the worst case is exponential? Research on "community structure" and "backdoors" of industrial formulas suggests that they have hidden structure, but no complete explanation exists.

**Open questions.**

- Whether a general method can ever beat exponential time in the worst case, which is the P versus NP question.
- Why CDCL works so well, and how to make it parallel on very many processors.
- How to combine learned guidance with the guarantees of exact solvers, and how to make huge proofs understandable.

?? What did Heule, Kullmann and Marek's 2016 result show?
- That all formulas are satisfiable.
- *That the numbers 1 to 7,824 can be coloured to avoid a single-coloured right triangle but 1 to 7,825 cannot, shown by a very large machine-checked proof.
- That SAT is solved in polynomial time.
- That solvers cannot be trusted.
>> A SAT solver settled the Boolean Pythagorean triples problem with a proof of about 200 terabytes.

@@ theorem-proving
say: Automated theorem proving derives a conclusion from facts by explicit rules of inference, so that if it succeeds, every step can be checked and the conclusion is guaranteed to follow.
mixup: A proof by machine is not a guess that sounds convincing. Each step is a rule applied exactly, and a small, simple checker can verify the whole thing. The hard part is finding the proof, not trusting it: search is huge, while checking is cheap.
real: In 1956 Allen Newell, Herbert Simon and Cliff Shaw ran a program called the Logic Theorist, often called the first AI program. It proved 38 of the first 52 theorems in the second chapter of Whitehead and Russell's Principia Mathematica, a classic book of formal logic. The program worked by searching for chains of logical steps from the axioms, guided by rules of thumb.
 
## 1
Think of a chain of dominoes. Each domino falls if the one before it falls. If you can show that the first domino falls, and that each domino knocks down the next, then you know the last one falls, without having to watch.

A **proof** is like that. You start with things you know are true (the facts), and you apply a rule that lets you safely say a new thing is true. Then you apply rules again to what you now have. At the end you reach the thing you wanted to show. If every step used a valid rule, the conclusion *has* to be true.

**Automated theorem proving** is teaching a computer to find such chains. The computer tries rules, builds up new facts, and stops when it has reached the goal. Because each step is a plain rule, anyone, or any simple checking program, can go along the chain and confirm there is no gap.

?? Why can you trust a conclusion reached by a valid proof?
- Because a computer produced it.
- *Each step follows from the earlier ones by a rule that never leads from truth to falsehood.
- Because it is long.
- Because many people agree.
>> If every step is valid and the starting facts are true, the conclusion must be true.

## 2
**Automated theorem proving** is the use of programs to derive conclusions from premises using **rules of inference**. A rule of inference is a pattern that preserves truth. The most famous is **modus ponens**: from "if P then Q" and "P", conclude "Q".

**What a proof system needs.**

- A **language** for statements ([[propositional|propositional logic]] or [[first-order|first-order logic]]).
- **Rules** that make new statements from old ones.
- A **search** strategy to decide which rules to apply and in what order ([[search]]).

**A famous method: resolution** (Robinson, 1965). Write every statement as clauses, add the *negation* of the goal, and look for a contradiction. Two clauses that contain opposite literals combine into a shorter one. If you can derive the empty clause, the assumptions plus the negated goal cannot all be true, so the goal follows.

**Where you meet it.** Proof assistants such as Lean, Coq and Isabelle check mathematical proofs line by line, and also verify that software and hardware behave as intended ([[verification]]). Automatic provers are used inside those assistants.

**What it is not.**

- It is not a language model "reasoning" in words. A language model may suggest a step, but a proof system accepts a step only if a rule justifies it.
- It is not complete for all mathematics: Godel (1931) showed that in any consistent system strong enough for arithmetic there are true statements it cannot prove.
- It is not fast. Finding proofs is a huge search, and even in propositional logic it can be exponentially hard ([[complexity]]).

**How to think about it.** There are two jobs: **finding** a proof and **checking** it. Checking is easy and can be done by a tiny trusted program. Finding is hard. This split is the secret to trust in AI: let anything, including a neural network, propose a proof, and let a small checker accept or reject it. That is why proof assistants are now a testing ground for AI reasoning, and how [[sat|SAT solvers]], which do a restricted version of the job very well, certify their answers.

?? Why is checking a proof easier than finding one?
- Checking needs more computing.
- *Checking follows fixed steps, while finding means searching a huge space of possible steps.
- Proofs cannot be checked.
- Finding is always instant.
>> A checker only verifies each rule application; a prover must choose among countless options.

## 3
**Resolution by hand.** Premises, in words:

- If it rains, the ground is wet.
- If the ground is wet, the match is cancelled.
- It rains.

Goal: the match is cancelled. Write R (rain), W (wet), C (cancelled). An implication "if P then Q" is the clause $\lnot P \lor Q$.

| Clause | Meaning |
|---|---|
| 1. $\lnot R \lor W$ | if rain then wet |
| 2. $\lnot W \lor C$ | if wet then cancelled |
| 3. $R$ | it rains |
| 4. $\lnot C$ | negated goal (assume the match is *not* cancelled) |

**Resolve.** Two clauses with opposite literals ($X$ in one, $\lnot X$ in the other) combine, dropping that pair.

- Clauses 3 and 1: $R$ and $\lnot R \lor W$ give **5. $W$**.
- Clauses 5 and 2: $W$ and $\lnot W \lor C$ give **6. $C$**.
- Clauses 6 and 4: $C$ and $\lnot C$ give the **empty clause**, a contradiction.

The contradiction shows that assuming "not cancelled" is impossible, so the match **is** cancelled.

**Check against a truth table.** With only the premises $R \to W$ and $R$, a row where both are true needs $R$ true and then $W$ true. That fixes the other variable's value, so the conclusion cannot be false. The table has the same answer as the proof, but the table has $2^n$ rows for $n$ variables, while the proof has three steps.

**A proof in Lean** (a modern proof assistant), shown at depth 4, is just this chain written in a form the checker can read.

?? In the resolution proof, why do we add the negation of the goal?
- To make the proof longer.
- *If the premises plus "not goal" lead to a contradiction, then the goal must be true.
- Because goals are always false.
- To remove the premises.
>> Deriving the empty clause shows that "not goal" cannot hold alongside the premises.

## 4
**A proof in Lean 4.**

```lean
theorem my_and_swap (p q : Prop) (h : p ∧ q) : q ∧ p :=
  ⟨h.2, h.1⟩

theorem my_modus_ponens (p q : Prop) (hp : p) (hpq : p → q) : q :=
  hpq hp
```

The first says: from "p and q", conclude "q and p". `h.2` is the proof of $q$ and `h.1` of $p$. The second is modus ponens: `hpq` is a function from proofs of $p$ to proofs of $q$, and `hp` is a proof of $p$. In Lean, a proof is a program, and "the checker accepts it" means "it type-checks". This is the Curry-Howard link between proofs and programs.

**How provers search.**

| Method | Idea | Typical use |
|---|---|---|
| Resolution (Robinson, 1965) with refinements | Derive the empty clause from clauses plus negated goal | First-order logic provers such as Vampire, E |
| Tableaux | Break a formula into cases, close branches that clash | Teaching, some modal logics |
| SAT and SMT solving | Propositional search plus theories for numbers, arrays | Software and hardware checks (Z3, cvc5) |
| Interactive proof assistants | A person sets steps, with tactics that automate parts | Lean, Coq, Isabelle |
| Neural-guided proving | A model proposes steps or tactics, a checker validates | Research systems |

**Practical points.**

- **Unification** matches terms with variables, such as finding that $f(x, b)$ and $f(a, y)$ match when $x = a$ and $y = b$. It is the core of first-order proving.
- **Strategies** to tame the search: ordering literals, deleting redundant clauses, using equality rules (paramodulation).
- **Trust.** Provers can output a proof object, which a small kernel rechecks. Lean's kernel and Coq's are examples.
- **Libraries.** Lean's Mathlib holds a very large, growing body of formalised mathematics.

**Failure modes.** The search may not end (first-order logic is only semi-decidable: if a proof exists, it can be found, but a proof that none exists may never come). Formal statements may not say what you meant, so a correct proof proves the wrong thing; read the statement as carefully as the proof.

?? What makes a proof assistant's result trustworthy even if a neural network suggested the steps?
- The network is always right.
- *A small kernel checks every step by fixed rules, and rejects any step that is not justified.
- The proof is very long.
- The network signs the proof.
>> Trust sits in the small checker, not in the part that finds the proof.

## 5
**History.** The Logic Theorist (Newell, Shaw and Simon, 1956) began the field. Robinson (1965) gave resolution, which made first-order proving mechanical. Computer-assisted proofs followed: Appel and Haken (1976) proved the four colour theorem using a computer to check many cases, and Gonthier (2008) later wrote a fully formal proof in Coq. The Flyspeck project, led by Thomas Hales, completed a formal proof of the Kepler conjecture on stacking spheres in 2014.

**Learning to prove.** Polu and Sutskever (2020) used a language model, GPT-f, to propose steps in the Metamath system, with the checker deciding. Since then, systems for Lean and Isabelle have used language models to suggest tactics. DeepMind's AlphaGeometry (Trinh and colleagues, 2024) solved 25 of 30 olympiad-level geometry problems in a benchmark, close to the average of human gold medallists, by pairing a language model, which proposes constructions, with a symbolic engine that deduces. At the 2024 International Mathematical Olympiad, DeepMind's AlphaProof and AlphaGeometry 2 solved four of the six problems for 28 of 42 points, a silver-medal level, with AlphaProof's solutions written in Lean and so machine-checked.

**Why this matters beyond mathematics.** Formal proof gives a form of answer that does not depend on trusting the model that produced it. As AI systems write more code and mathematics, being able to check their work by machine is attractive ([[verification]]).

**Open questions.**

- Can learned systems find proofs of research-level theorems, and not just competition problems?
- How to turn informal mathematics, as people write it, into formal statements reliably (autoformalisation).
- How to build libraries that grow and stay maintainable, and how to make machine proofs understandable to people.

?? What was the pattern behind AlphaGeometry's success?
- A language model alone solved the problems.
- *A language model proposed constructions and a symbolic engine did the exact deduction.
- Humans solved the problems first.
- It used no proofs at all.
>> Combining learned suggestion with checked deduction gave results neither achieved alone.

@@ chaining
say: Forward chaining starts from known facts and applies rules to reach new conclusions; backward chaining starts from a goal and works out which facts would have to hold to support it.
mixup: The two are not different logics; they are two ways of searching the same rules. Forward chaining is driven by data and may derive many things nobody asked for. Backward chaining is driven by a question and only touches the rules that bear on it.
real: In 1980 the Digital Equipment Corporation began using a program called R1, later XCON, to decide how to configure the parts of customers' VAX computer orders. Written by John McDermott at Carnegie Mellon, it was a rule-based system that applied rules forwards to the facts of an order, and it grew to thousands of rules. It is often cited as one of the first expert systems to be used commercially at scale.
 
## 1
You have a recipe-card box with cards like: "If the dough has risen, then bake it." "If the oven is hot and the dough is shaped, then the dough can go in."

Imagine two ways of using it.

**Forward**: you look at what you have. The dough has risen. The oven is hot. You flip through the cards, and each time one matches your situation, you do what it says and note a new fact. You keep going until nothing new comes up. You started with facts and moved towards conclusions.

**Backward**: you start with a question. "Can I serve bread tonight?" You look for a card whose conclusion is that. It says "if the bread is baked". Is it? Look for a card that says how bread gets baked, and so on, until you reach things you know already, or things you cannot show. You started with the goal and worked back to the facts.

Both use the same cards. They differ in where they start.

?? What is the difference between forward and backward chaining?
- They use different rules.
- *Forward starts from known facts and derives conclusions; backward starts from a goal and looks for the facts that would support it.
- Backward is always faster.
- Forward chaining is only for games.
>> Same rules, opposite direction of search.

## 2
**Chaining** is a way of reasoning with if-then rules of the form: *if these conditions hold, then this conclusion holds*. The rules are usually written in [[first-order|first-order logic]] or a simpler subset, with variables standing for objects.

- **Forward chaining** (data-driven): keep a store of known facts. Find a rule whose conditions all hold, add its conclusion as a new fact, and repeat until nothing new appears.
- **Backward chaining** (goal-driven): to prove a goal, find a rule whose conclusion matches it, then try to prove each of its conditions as a new goal. Stop when goals are known facts.

**Where you meet it.** Rule engines in insurance, tax and compliance ([[rule-engines]]), diagnosis systems, configuration tools, and the programming language Prolog, which is built on backward chaining.

**What it is not.**

- It is not learning. The rules are written by people (or extracted from text), and the machine only applies them.
- It is not fuzzy. A rule either fires or it does not, though some systems attach confidence numbers.
- It is not the same as [[theorem-proving|full theorem proving]], which handles any logical statement. Chaining restricts the rules to a shape that is quick to apply.

**How to think about it.** Choose the direction by the shape of the problem. If you have lots of data coming in and want to know everything that follows (a monitoring system watching events), go forward. If you have a specific question and lots of possible facts (is this claim covered?), go backward, so you only look at what bears on the question. Rules in a chain can also *explain themselves*: the trail of rules that fired is the reason for the conclusion ([[explanations-logic]]). That is a strength that learned models find hard to match.

?? When is backward chaining the better choice?
- When you want every possible conclusion.
- *When you have a specific question and want to look only at the facts that bear on it.
- When there are no rules.
- When the rules are secret.
>> Working from the goal avoids deriving things nobody asked about.

## 3
**Rules and facts.** A small medical advice system.

| Rule | If | Then |
|---|---|---|
| R1 | fever and cough | flu_suspected |
| R2 | flu_suspected and over_65 | see_doctor |
| R3 | flu_suspected and not over_65 | rest_at_home |

Facts: fever, cough, over_65.

**Forward chaining.**

1. Check R1: fever and cough are both known, so add **flu_suspected**.
2. Check R2: flu_suspected and over_65 are known, so add **see_doctor**.
3. Check R3: its condition "not over_65" fails. Nothing more fires.

Final facts: fever, cough, over_65, flu_suspected, see_doctor. The system worked out two new facts, including one for which nobody asked.

**Backward chaining.** Goal: see_doctor?

1. Rule R2 concludes see_doctor. New goals: flu_suspected and over_65.
2. over_65: a known fact. Done.
3. flu_suspected: rule R1 concludes it. New goals: fever and cough.
4. Both are known facts. Done.

Goal proved, and the trail (R2 using R1) is the explanation. Backward chaining never looked at R3.

**What if a fact is missing?** Remove "cough". Forward chaining derives nothing, because flu_suspected needs both fever and cough; backward chaining ends with the goal "cough" unproved, and a good system can ask the user "do you have a cough?" That ability to ask for the missing fact is one reason expert systems used backward chaining.

**Cost.** With $n$ facts and $r$ rules, a naive forward pass checks every rule against every fact, over and over. The Rete algorithm (Forgy, 1982) remembers partial matches between passes so the work is shared.

?? In the example, why did backward chaining never look at rule R3?
- R3 is broken.
- *R3 does not conclude see_doctor, so it does not bear on the goal.
- R3 is too long.
- Backward chaining skips every third rule.
>> Only rules whose conclusions match the current goal are tried.

## 4
**Forward chaining in a few lines of Python.**

```python
rules = [({"fever", "cough"}, "flu_suspected"),
         ({"flu_suspected", "over_65"}, "see_doctor")]
facts = {"fever", "cough", "over_65"}

changed = True
while changed:                                   # repeat until nothing new
    changed = False
    for conditions, conclusion in rules:
        if conditions <= facts and conclusion not in facts:
            facts.add(conclusion)
            changed = True
```

**Backward chaining.**

```python
def prove(goal, facts, rules, seen=()):
    if goal in facts:
        return True
    if goal in seen:                             # avoid circular reasoning
        return False
    return any(all(prove(c, facts, rules, seen + (goal,)) for c in conditions)
               for conditions, conclusion in rules if conclusion == goal)
```

**With variables** (first-order rules) the matching step becomes **unification**: matching `parent(X, bob)` against `parent(alice, bob)` binds `X = alice`. Prolog does this natively, with rules written like `grandparent(X, Z) :- parent(X, Y), parent(Y, Z).` and a query answered by backward chaining and backtracking ([[backtracking]]). Datalog is a restricted, always-terminating version used in databases and program analysis.

| Engine | Direction | Notes |
|---|---|---|
| Prolog (SWI, Scryer) | Backward | Depth-first, can loop on left-recursive rules |
| Datalog (Souffle) | Forward, bottom-up | Always terminates, fast analysis |
| Drools, CLIPS, Jess | Forward (Rete) | Business rules, production systems |
| Hybrid | Both | Many production systems |

**Failure modes and debugging.**

- **Rule conflicts**: two rules fire with different conclusions. Decide a policy: priority, specificity or most recent.
- **Loops**: rule A needs B and B needs A. Track goals already open.
- **Explosion**: forward chaining can derive vast numbers of facts. Limit scope or use goal-directed rewriting ("magic sets").
- **Negation**: "not over_65" means "cannot be shown to be over 65" in most systems, which differs from "is known to be under 65".
- Log every rule firing; it is your debugger and your audit trail.

?? What does unification do in first-order chaining?
- It deletes duplicate rules.
- *It matches patterns containing variables against facts and finds the values that make them equal.
- It sorts rules by priority.
- It turns rules into probabilities.
>> Binding X to alice makes parent(X, bob) match parent(alice, bob).

## 5
**Origins.** Forward-chaining production systems came out of work by Newell and Simon on human problem solving in the 1960s and 1970s. Backward chaining was central to MYCIN (Shortliffe and colleagues, 1970s), an early medical expert system, and to Prolog (Colmerauer and Roussel, 1972, with Kowalski's logical interpretation). R1 (McDermott, 1982) showed forward chaining at commercial scale, and Forgy's Rete algorithm (1982) made large rule sets fast.

**With language models.** Clark, Tafjord and Richardson (2020) trained transformers to answer questions about facts and rules written in English, and found they could judge conclusions that required several steps of chaining, which they called "soft reasoners". Kazemi and colleagues (2023) built LAMBADA, which has a language model carry out backward chaining step by step, picking a rule, breaking the goal into sub-goals and checking facts, and found it more accurate than chain-of-thought on logical reasoning benchmarks that needed longer proofs. Systems of this kind use the model for language and the chaining procedure for structure ([[chain-of-thought]], [[reasoning]]).

**Explanations.** Because chaining records why a conclusion holds, it remains attractive where decisions must be justified, as in lending and law. Deriving a short, correct explanation from a learned model remains much harder ([[explanations-logic]], [[explain-predictions]]).

**Open questions.**

- How to learn rules from data that are accurate and also understandable.
- How to make language models apply a given set of rules faithfully instead of drifting from them ([[faithfulness]]).
- How to handle uncertainty and exceptions without losing the clarity of rules, as in [[default-reasoning]].

?? What did LAMBADA (Kazemi and colleagues, 2023) do?
- Replaced the language model with a database.
- *Had a language model carry out backward chaining step by step, which helped on reasoning that needed long proofs.
- Removed the need for rules.
- Trained a model to do forward chaining only.
>> Structuring the model's reasoning as goal-directed rule application made longer logical proofs more reliable.

@@ exact-inference
say: Exact inference computes the precise probability of a question in a Bayesian network by organising the sums so that shared work is done once, and it stays practical when the network is small or shaped like a tree.
mixup: Exact does not mean fast. In the worst case it is as hard as problems believed to be unsolvable quickly. What makes it practical is the network's shape: a chain or tree is easy, while a tangled web of links is not.
real: In 1988 Steffen Lauritzen and David Spiegelhalter published a method for computing exact probabilities in networks of uncertain causes and effects, and illustrated it with a small medical network about chest disease, which asks how a visit to Asia, smoking, tuberculosis, lung cancer and bronchitis relate to symptoms and X-ray results. The network, often called "Asia", is still used in textbooks and software to teach and test inference.
 
## 1
A doctor sees a patient with a fever and a cough. Flu is possible. So is a cold, or something rarer. Each cause makes the symptoms more or less likely. The doctor has a rough idea how common each illness is, and how often each causes each symptom. The question: *given these symptoms, how likely is flu?*

Working this out means adding up the chances of every way the symptoms could have come about, flu or no flu, and comparing. With two illnesses and two symptoms, that is a few sums. With a hundred possible illnesses and symptoms, the number of combinations is astronomical.

**Exact inference** is the art of doing those sums without drowning in them. The trick is to notice that many sums share parts, so you do each shared part once. It is like working out a restaurant bill table by table, instead of adding every plate separately in a huge pile.

?? What problem does exact inference solve?
- Deciding which illness is most common.
- *Computing the precise probability of a question given what is observed, in a network of causes and effects.
- Guessing the answer at random.
- Drawing the network.
>> It gives the exact answer to questions like "how likely is flu, given these symptoms?"

## 2
**Exact inference** computes the exact probability of some variables given evidence, in a [[bayes-nets|Bayesian network]]: a graph where each variable depends on a few parents, and the joint probability is the product of small tables.

$$P(X_1, \ldots, X_n) = \prod_i P(X_i \mid \text{parents}(X_i))$$

To answer a question, you take the joint and **sum out** (marginalise) every variable you do not care about, with the evidence fixed. Done naively, with $n$ yes-or-no variables, you add up $2^n$ terms.

**Main methods.**

- **Enumeration**: add up everything. Simple and exponential.
- **Variable elimination**: sum out one variable at a time, reusing partial results.
- **Message passing** (belief propagation, Pearl): on a tree, each node sends its neighbours a summary of what it knows, and everything is exact in two passes.
- **Junction tree** (Lauritzen and Spiegelhalter, 1988): turn a general network into a tree of clusters and do message passing on it.

**Where you meet it.** Small diagnosis and risk networks in medicine, fault finding in engineering, and the inner workings of hidden Markov models ([[hmm]]), which are chain-shaped networks.

**What it is not.** It is not [[approx-inference|approximate inference]], which estimates the answer by sampling. It is not learning the network (that is [[bayesian-ml]]). And it is not always possible: in general it is NP-hard (Cooper, 1990).

**How to think about it.** The cost depends not on how many variables there are but on the **treewidth**: roughly, how tangled the graph is. A chain of a thousand variables is cheap, because each sum only involves two neighbours. A grid or a densely connected network is expensive, because summing out one variable creates a table over many others. Exact inference is also the *reference answer* against which approximate methods are tested.

?? What does the cost of exact inference mostly depend on?
- The colour of the network.
- *The network's treewidth, or how tangled its connections are.
- How many people use it.
- The number of observations only.
>> Chains and trees are cheap; densely connected networks are costly.

## 3
**A chain by hand.** Three yes-or-no variables: $A \to B \to C$.

| Quantity | Value |
|---|---|
| $P(A=1)$ | 0.3 |
| $P(B=1 \mid A=1)$ | 0.9 |
| $P(B=1 \mid A=0)$ | 0.2 |
| $P(C=1 \mid B=1)$ | 0.8 |
| $P(C=1 \mid B=0)$ | 0.1 |

**Goal: $P(C=1)$.**

**Enumeration** adds up all 8 combinations of $A, B, C$ where $C=1$ (four of them matter):

- $A=1, B=1$: $0.3 \times 0.9 \times 0.8 = 0.216$
- $A=1, B=0$: $0.3 \times 0.1 \times 0.1 = 0.003$
- $A=0, B=1$: $0.7 \times 0.2 \times 0.8 = 0.112$
- $A=0, B=0$: $0.7 \times 0.8 \times 0.1 = 0.056$

Sum: $0.387$.

**Variable elimination** does the same with less work. Eliminate $A$ first:

$P(B=1) = 0.3 \times 0.9 + 0.7 \times 0.2 = 0.27 + 0.14 = 0.41$, so $P(B=0) = 0.59$.

Then $B$: $P(C=1) = 0.41 \times 0.8 + 0.59 \times 0.1 = 0.328 + 0.059 = 0.387$.

Same answer. For a chain of $n$ variables, elimination takes about $n$ small steps; enumeration takes $2^n$ terms.

**Diagnosis, with evidence.** Flu has prior 0.1. Fever appears with probability 0.8 if flu, 0.1 if not. Cough appears with probability 0.7 if flu, 0.2 if not. Given fever and cough (assume they are independent given flu status):

- Flu: $0.1 \times 0.8 \times 0.7 = 0.056$
- No flu: $0.9 \times 0.1 \times 0.2 = 0.018$

$P(\text{flu} \mid \text{fever, cough}) = 0.056 / (0.056 + 0.018) \approx 0.757$. One symptom alone gave $0.08 / 0.17 \approx 0.47$; the second raised it to about 76%.

?? In the chain example, what is P(B = 1)?
- 0.3
- 0.9
- *0.41
- 0.387
>> P(B=1) = 0.3 × 0.9 + 0.7 × 0.2 = 0.41.

## 4
**Enumeration in code**, for the flu network:

```python
p_flu = 0.1
p_fever = {True: 0.8, False: 0.1}      # P(fever | flu?)
p_cough = {True: 0.7, False: 0.2}      # P(cough | flu?)

def joint(flu):                        # P(flu?, fever, cough)
    prior = p_flu if flu else 1 - p_flu
    return prior * p_fever[flu] * p_cough[flu]

print(joint(True) / (joint(True) + joint(False)))    # 0.7567...
```

**Variable elimination in general.** Each conditional table is a *factor*. To eliminate a variable, multiply all factors that mention it, sum it out, and put the new factor back. The largest factor created sets the cost: it has $2^{w+1}$ entries for a width $w$. **Treewidth** is the best possible $w$ over all elimination orders. Finding the best order is itself hard, so heuristics such as "eliminate the variable that creates the smallest factor" are used.

| Method | Good for | Weakness |
|---|---|---|
| Variable elimination | One-off queries | Redoes work for each new query |
| Junction tree | Many queries on one network | Memory grows with the largest cluster |
| Belief propagation on a tree | Chains, trees, HMMs | Not exact on loops |
| Knowledge compilation (arithmetic circuits) | Many queries, fixed network | Compilation can be huge (Darwiche, 2003) |

**Tools.** `pgmpy` in Python, `libDAI`, Hugin, Netica, and the inference layers of probabilistic programming systems ([[prob-programs]]).

**Practical points.** Work in logs, or normalise often, to avoid numbers too small to store ([[floating-point]]). Prune variables that are not ancestors of the query or evidence, since they cannot matter. When the network is too tangled, move to [[approx-inference]], and keep the exact method for checking small cases.

**Debugging.** Check that each conditional table sums to 1 over the child's values. Compare with brute-force enumeration on a tiny version of your network.

?? Why does variable elimination beat plain enumeration on a chain?
- It ignores some variables.
- *It sums out one variable at a time and reuses the partial results, so the work grows linearly instead of exponentially.
- It uses random numbers.
- It skips the evidence.
>> Each elimination step involves only a small factor, not the whole joint table.

## 5
**Foundations.** Pearl (1982, and his 1988 book) gave message passing on trees. Lauritzen and Spiegelhalter (1988) extended exact inference to general networks through junction trees. Zhang and Poole (1994) and Dechter (1996) presented variable elimination and bucket elimination. Cooper (1990) proved that exact inference in general Bayesian networks is NP-hard, so no method is quick on every network.

**Tractable models by design.** Instead of taking any network and hoping for low treewidth, some model families are built so that exact inference is always fast. Sum-product networks (Poon and Domingos, 2011) and the broader family of probabilistic circuits compute exact probabilities in time that grows with the size of the circuit, and can be learned from data. Their trade-off is expressiveness: the tidier the structure, the harder it is to capture everything.

**Links to learning and language models.** Exact inference in chains gives the forward-backward algorithm for hidden Markov models, and its relatives sit inside speech recognition and gene finding. Whether modern neural networks do anything like exact inference internally is a live question. Language models can approximate Bayesian reasoning in simple tasks, but often fail when many pieces of evidence interact ([[uncertainty]], [[bayes]]).

**Gold standard use.** Exact answers on small networks are used to test sampling methods and variational methods, and to check that a probabilistic programming system is correct.

**Open questions.**

- Better ways to find low-width elimination orders, and ways to make the structure of a problem visible automatically.
- Tractable models that are as expressive as deep networks.
- Exact guarantees for hybrid systems that mix learned parts with probabilistic reasoning.

?? What did Cooper (1990) prove?
- Exact inference is always easy.
- *Exact inference in general Bayesian networks is NP-hard, so no method is fast on every network.
- Bayesian networks cannot be built.
- Approximation is impossible.
>> Worst-case difficulty is why structure and approximation matter.

@@ approx-inference
say: When exact answers are too expensive, approximate inference estimates probabilities by drawing many samples (or by fitting a simpler distribution), trading a little accuracy for answers that can actually be computed.
mixup: An approximation is not a rough guess to be shrugged at. A well-run sampler gets as close to the truth as you have patience for, and its error can be measured. The danger is a sampler that looks finished but has not explored the whole picture, which is why checking convergence is part of the method.
real: In the late 1980s a team at the Medical Research Council's Biostatistics Unit in Cambridge, including David Spiegelhalter, Andrew Thomas and Wally Gilks, began building BUGS, software in which a statistician writes down a model and the computer samples from the result. It used Gibbs sampling, a method published for image restoration by Stuart Geman and Donald Geman in 1984. BUGS made Bayesian analysis of complicated models practical for ordinary statisticians.
 
## 1
You want to know the chance that a fair-looking game of cards deals you a certain hand. You could work it out with a pile of algebra. Or you could shuffle and deal a thousand times, and count how often the hand comes up.

The second method does not give you the exact answer. But it gets close, and the more deals you do, the closer it gets. And it works even when the algebra is a nightmare.

**Approximate inference** uses this idea for questions about uncertain causes. We cannot add up every possibility, because there are too many. So we *simulate* the situation many times, throw away the runs that do not match what we saw, and count what happened in the rest. The share of the runs in which something happened is our estimate of how likely it is.

?? How does approximate inference estimate a probability?
- By asking an expert.
- *By simulating many runs of the situation and counting how often the event happens among runs that match what was observed.
- By adding up every possible case exactly.
- By picking the most common answer.
>> Counting over many simulated runs gives an estimate that improves with more runs.

## 2
**Approximate inference** estimates the answers that [[exact-inference|exact inference]] cannot afford to compute, in networks and models with many variables.

**Two main families.**

- **Sampling**: draw random examples that follow the model, and average. It is guaranteed to converge to the truth with enough samples, but may be slow.
  - *Rejection sampling*: simulate the model, keep runs that match the evidence.
  - *Likelihood weighting*: fix the evidence and give each run a weight for how well it explains it.
  - *Markov chain Monte Carlo* ([[mcmc]]): walk through plausible worlds, each step depending on the last. Gibbs sampling updates one variable at a time given all the others.
- **Variational inference**: pick a simple family of distributions and find the member closest to the true answer. Fast, but biased by the choice of family.

**Where you meet it.** Large models in science (cosmology, genetics, epidemiology), finance and engineering. Whenever a scientist uses PyMC or Stan, an approximate method runs underneath ([[prob-programs]]).

**What it is not.** It is not cheating. And it is not the same as ignoring uncertainty: its output is a whole distribution, including how unsure the answer is.

**How to think about it.** Exact inference sums over the whole space. Sampling visits the *important part* of the space, in proportion to how likely each part is, and a sum over a few thousand good points can match a sum over a billion. That is Monte Carlo ([[monte-carlo]]), and it is what makes inference in [[bayesian-ml|Bayesian learning]] practical. The skill is knowing whether the sampler has really found all the important regions.

?? What is the main risk of a sampler that looks finished?
- It uses too little memory.
- *It may not have explored all the important regions, so its answer looks confident but is wrong.
- It always runs forever.
- It cannot give a number.
>> Convergence has to be checked, because a stuck sampler gives tidy but wrong answers.

## 3
**Rejection sampling by hand.** The flu network again: flu has probability 0.1; fever appears with probability 0.8 if flu and 0.1 if not. We observe a fever. How likely is flu?

Simulate 1,000 people.

| Group | Count | With fever |
|---|---|---|
| Flu | 100 | $100 \times 0.8 = 80$ |
| No flu | 900 | $900 \times 0.1 = 90$ |

Keep the 170 who have a fever. Of them, 80 have flu: $80 / 170 \approx 0.47$. The exact answer is $0.08 / 0.17 \approx 0.47$. We got it by counting.

**The waste problem.** Only 170 of 1,000 runs were kept. If the evidence were rarer, say a symptom that occurs in 1 in 10,000 people, 9,999 of every 10,000 runs would be thrown away. **Likelihood weighting** fixes this: do not simulate the fever. Instead, simulate flu, and give each run a weight for how likely the observed fever is.

| Group | Count | Weight | Total weight |
|---|---|---|---|
| Flu | 100 | 0.8 | 80 |
| No flu | 900 | 0.1 | 90 |

Estimate: $80 / (80 + 90) \approx 0.47$. Every run counts, and none are wasted.

**Gibbs sampling by hand, in words.** Start with a guess for all variables. Pick one variable and replace it with a random draw from its distribution *given the current values of all the others*. Do the same for the next variable, and cycle. After a warm-up period (burn-in), the sequence of states is distributed like the true answer. You count how often the event of interest occurs in the sequence.

**How accurate is it?** The error of an average of $N$ independent samples shrinks like $1/\sqrt{N}$. To get one more digit of accuracy, you need 100 times more samples.

?? Why does likelihood weighting waste less effort than rejection sampling?
- It uses fewer variables.
- *It does not throw runs away; it gives each run a weight for how well it explains the evidence.
- It ignores the evidence.
- It uses exact sums.
>> Every simulated run contributes, in proportion to how likely the observed evidence is under it.

## 4
**Rejection sampling in code.**

```python
import random

def sample():
    flu = random.random() < 0.1
    fever = random.random() < (0.8 if flu else 0.1)
    return flu, fever

kept = [flu for flu, fever in (sample() for _ in range(100_000)) if fever]
print(sum(kept) / len(kept))        # close to 0.47 (exact: 0.4706)
```

**Methods compared.**

| Method | Strengths | Weaknesses |
|---|---|---|
| Rejection | Simple, exact in the limit | Wasteful with rare evidence |
| Likelihood weighting | Uses all runs | Weights can collapse onto a few runs |
| Gibbs | Easy when conditionals are known | Slow when variables are strongly linked |
| Metropolis-Hastings | Works for any model you can score | Needs tuning of the proposal |
| Hamiltonian Monte Carlo and NUTS (Hoffman and Gelman, 2014) | Efficient for many continuous variables; used in Stan and PyMC | Needs gradients, struggles with sharp curves |
| Sequential Monte Carlo (particle filters) | Sequences, changing evidence | Particle degeneracy |
| Variational inference | Very fast, scales to big data | Underestimates uncertainty, biased by family |

**Variational inference.** Pick a simple family $q$ and maximise the evidence lower bound (ELBO), which is equivalent to minimising the KL divergence from $q$ to the true posterior ([[kl-divergence]]). Blei, Kucukelbir and McAuliffe (2017) review it.

**Diagnosing MCMC.**

- Run several chains from different starts and compute **R-hat**; values near 1 (below about 1.01 in recent advice, Vehtari and colleagues, 2021) suggest agreement.
- Check the **effective sample size**: dependent samples carry less information than independent ones.
- Look at trace plots; a chain that wanders slowly or sticks is a warning.
- In Hamiltonian samplers, divergences suggest trouble with the model's shape.

**Failure modes.** Multiple separated peaks (a chain can stay in one), strong correlation between variables, and heavy tails. Cures: reparameterise the model, use tempering or many chains, or switch method.

?? What does an R-hat value well above 1 tell you?
- The model is correct.
- *Different chains disagree, so the sampler has probably not converged.
- The samples are independent.
- The prior is wrong.
>> Disagreement between chains started in different places signals incomplete exploration.

## 5
**Origins.** The Monte Carlo method came from Ulam, von Neumann and Metropolis in the 1940s. Metropolis and colleagues (1953) gave the algorithm for sampling from complicated distributions; Hastings (1970) generalised it. Geman and Geman (1984) introduced Gibbs sampling for image restoration, and Gelfand and Smith (1990) showed it could be used for general Bayesian statistics, which launched modern Bayesian computing.

**Amortised inference.** Instead of running a sampler each time, train a network to output the answer directly. The variational autoencoder (Kingma and Welling, 2014) does this for latent-variable models ([[vae]]). Cranmer, Brehmer and Louppe (2020) review simulation-based inference, in which networks learn to infer the parameters of scientific simulators whose probabilities cannot be written down, with applications in physics and astronomy.

**Sampling in diffusion models and language models.** Sampling images from a diffusion model ([[diffusion]]) is a form of approximate inference, as is drawing text from a language model ([[sampling]]). Using such models as *priors* in inference, and steering their sampling by evidence, is an active area.

**Scale.** Stochastic variational inference (Hoffman and colleagues, 2013) uses small batches of data, so Bayesian methods can run on large datasets. MCMC itself is hard to run on huge data because every step looks at all of it, although subsampling methods exist.

**Open questions.**

- How to know when an approximation is good enough, with guarantees, and not only with checks that can be fooled.
- Faster samplers for multimodal and high-dimensional problems.
- How to combine amortised learned inference with the correctness of sampling.

?? What does amortised inference do?
- Runs a sampler for longer.
- *Trains a network to produce answers directly, so each new question is answered quickly without a fresh sampling run.
- Replaces the model with a table.
- Removes the prior.
>> The cost of inference is paid once in training, then spread over many questions.

@@ value-iteration
say: Value iteration works out how good every state is by repeatedly updating each estimate from the estimates of the states it can lead to, until the numbers stop changing; the best action then follows.
mixup: The "value" of a state is not its immediate reward. It is the total reward you can expect from there on if you act well, which includes everything that follows. A state with a poor immediate reward can have a high value if it leads somewhere good.
real: In 1957 the American mathematician Richard Bellman published his book "Dynamic Programming", which set out the idea that the value of a decision problem can be computed by breaking it into smaller steps: the best total from here equals the best of immediate reward plus the best total from where you land. In 1960 Ronald Howard published a book on dynamic programming and Markov processes that introduced policy iteration. Their equations are the base of reinforcement learning.
 
## 1
You are walking down a corridor towards a door. Every step takes a minute. The corridor has three spots before the door. How far is each spot from "done"?

From the spot next to the door: one step. From the spot before that: that step, plus the one more. And so on. You can work it out by starting at the door and moving backwards: each spot's cost is one step plus the cost of the spot it leads to.

Now make it harder: sometimes your step fails and you stay where you are, and you want the quickest plan on average. You cannot just count. But you can still do something similar. Make a first guess for how long each spot takes (say zero). Then update each guess using its neighbours' guesses: one step plus a weighted average of where you may end up. Do that again and again. Each time the guesses get closer to the truth, until they stop changing.

That is **value iteration**: repeatedly improving the estimate of how good each place is, using the estimates of the places it leads to.

?? What does value iteration do with each estimate?
- Leaves it alone.
- *Improves it using the current estimates of the places it can lead to, again and again until it settles.
- Replaces it with a random number.
- Doubles it.
>> Each round passes information one step further, and the estimates converge.

## 2
Value iteration solves a **Markov decision process** ([[mdp]]): states, actions, probabilities of moving between states, and rewards. The aim is a **policy**, a rule saying which action to take in each state, that gives the highest total reward.

**The value of a state**, $V(s)$, is the expected total reward from $s$ if you act best from then on. It obeys the **Bellman equation**:

$$V(s) = \max_a \sum_{s'} P(s' \mid s, a)\,\big[ R(s, a, s') + \gamma V(s') \big]$$

In words: pick the action with the best average of (immediate reward plus discounted value of where you land). The **discount** $\gamma$, between 0 and 1, makes later rewards count a little less and keeps totals finite.

**Value iteration** starts with any guess (say all zeros) and applies the right-hand side as an update to every state, over and over. The estimates converge to the true values, and the best action in each state is the one that achieves the maximum.

**Policy iteration** alternates two steps: *evaluate* the current policy (find the value of following it), then *improve* it (switch to the best action given those values). It usually needs fewer rounds, but each round does more work.

**Where you meet it.** Planning in robots and games where the model of the world is known, inventory and maintenance planning, and as the idea underneath reinforcement learning ([[q-learning]], [[reinforcement]]).

**What it is not.** It is not learning from experience: it needs the model (the probabilities and rewards). Reinforcement learning is what you do when you don't have it.

**How to think about it.** This is [[path-cost|cheapest-path]] reasoning for a world that is uncertain. Instead of one route, you compute the best *action everywhere*, a full plan for every situation. And the central trick, that the value of now is the immediate reward plus the value of next, is what lets a hard long-term problem be solved by many small local updates.

?? What does the discount factor gamma do?
- Increases the reward.
- *Makes later rewards count a little less, keeping the total finite and favouring sooner results.
- Chooses the action.
- Sets the number of states.
>> A gamma below 1 shrinks the weight of rewards that are far in the future.

## 3
**A corridor by hand.** Three spots 1, 2, 3, and a door (state 4, finished). Each turn costs 1 (reward $-1$). The action "right" works with probability 0.8, and with probability 0.2 you stay where you are. Use $\gamma = 1$. The aim is to take as few turns as possible, on average.

The update for spot $s$: $V(s) \leftarrow -1 + 0.8\,V(s+1) + 0.2\,V(s)$, with $V(4) = 0$.

Start with all zeros.

| Round | $V(1)$ | $V(2)$ | $V(3)$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 1 | $-1$ | $-1$ | $-1$ |
| 2 | $-2.0$ | $-2.0$ | $-1.2$ |
| 3 | $-3.0$ | $-2.36$ | $-1.24$ |

Check one entry: round 2, spot 3: $-1 + 0.8 \times 0 + 0.2 \times (-1) = -1.2$. Round 3, spot 2: $-1 + 0.8 \times (-1.2) + 0.2 \times (-2.0) = -1 - 0.96 - 0.4 = -2.36$.

**Where does it end up?** At the fixed point, $V(s) = -1 + 0.8\,V(s+1) + 0.2\,V(s)$ gives $0.8\,V(s) = -1 + 0.8\,V(s+1)$, so $V(s) = V(s+1) - 1.25$. Hence $V(3) = -1.25$, $V(2) = -2.5$, $V(1) = -3.75$. The numbers in the table are creeping towards those: each step you can expect to take 1.25 turns, because a step succeeds only 80% of the time ($1 / 0.8 = 1.25$).

**The policy.** The other action, "stay", gives $-1$ and goes nowhere, so it is never better. The best action everywhere is "right". The values changed during iteration, but the policy settled immediately.

**Why it must converge.** Each round shrinks the largest error by at least a factor $\gamma$ when $\gamma < 1$. (With $\gamma = 1$, as here, the problem still converges because the door ends each episode.)

?? In the corridor, why is the expected cost per step 1.25 turns?
- The corridor is longer than it looks.
- *Each step succeeds with probability 0.8, so on average it takes 1 / 0.8 = 1.25 turns.
- The door is slow.
- The discount is 1.25.
>> A step that works 80% of the time needs 1.25 tries on average.

## 4
**Value iteration in code.**

```python
def value_iteration(states, actions, P, R, gamma=0.9, tol=1e-6):
    """P(s, a) -> list of (next_state, prob); R(s, a, s2) -> reward.
       Terminal states are not in `states`; their value counts as 0."""
    V = {s: 0.0 for s in states}
    while True:
        delta = 0.0
        for s in states:
            best = max(sum(p * (R(s, a, s2) + gamma * V.get(s2, 0.0))
                           for s2, p in P(s, a))
                       for a in actions(s))
            delta = max(delta, abs(best - V[s]))
            V[s] = best
        if delta < tol:
            return V
```

On the corridor (with `gamma=1.0`) this converges to about $-3.75$, $-2.5$, $-1.25$.

**Cost.** Each sweep costs $O(|S|^2 |A|)$ for a dense model. The number of sweeps needed grows as $\gamma$ approaches 1, roughly like $\log(1/\epsilon) / (1 - \gamma)$.

| Method | Idea | Trade-off |
|---|---|---|
| Value iteration | Update values; derive policy at the end | Simple; many cheap sweeps |
| Policy iteration | Evaluate policy exactly, then improve | Few rounds; each round costs a linear solve |
| Asynchronous / prioritised sweeping | Update the states where change is greatest | Faster in practice |
| Linear programming | Solve for values directly | Exact, but memory-hungry |
| Approximate dynamic programming | Fit a function (such as a network) to the values | Scales to huge spaces, loses guarantees |

**Practical issues.**

- **The curse of dimensionality** (Bellman's phrase): the number of states grows exponentially with the number of variables, so table methods stop working far short of real-world sizes ([[curse-dim]]).
- **You need the model.** If transition probabilities are unknown, learn the values from experience instead ([[q-learning]], [[td-learning]]).
- **Terminal states and discount**: with $\gamma = 1$ make sure that every policy eventually ends, or the values can diverge.
- **Debugging.** Print the change per sweep; it should fall steadily. If values explode, check signs of rewards and that probabilities sum to 1. If the policy looks silly, plot $V$ on the state grid.

**Tools.** Gymnasium environments (FrozenLake) for small tests, `pymdptoolbox`, and the solvers inside planning libraries.

?? What happens to the number of sweeps as gamma gets closer to 1?
- It falls to zero.
- *It grows, because rewards far in the future still matter and information must travel further.
- It stays fixed.
- It becomes random.
>> Convergence slows like 1 / (1 − γ).

## 5
**Foundations.** Bellman (1957) introduced dynamic programming and the optimality equation. Howard (1960) introduced policy iteration. Puterman's textbook (1994) is the standard reference. Watkins (1989) removed the need for a model with Q-learning ([[q-learning]]), and Bertsekas and Tsitsiklis (1996) developed "neuro-dynamic programming", which approximates values with function approximators.

**Planning inside networks.** Tamar and colleagues (2016) built "value iteration networks", in which a neural network contains a layer that performs value iteration on a learned map, so that a system can learn to plan. MuZero (Schrittwieser and colleagues, 2020) learned a model of its environment, with no rules given, and planned in it with search guided by learned values and policies, reaching strong play in Go, chess, shogi and Atari games.

**Values in language models.** Reinforcement learning from human feedback ([[rlhf]]) uses learned value estimates to reduce variance in training. Process reward models, which score each step of a reasoning chain (Lightman and colleagues, 2023), act as a kind of value function for reasoning: they estimate how promising a partial solution is ([[reasoning]], [[test-time-compute]]).

**Theory.** For $\gamma$ close to 1, value iteration needs many sweeps, and more refined methods have been analysed to find the best possible guarantees. Distributional reinforcement learning (Bellemare, Dabney and Munos, 2017) learns the whole distribution of returns, not only their mean.

**Open questions.**

- How to get the benefits of exact planning when the state space is huge and the model is learned and imperfect.
- How to keep planning safe when the learned model is wrong in rare, important states.
- How to use value ideas to guide the reasoning of language models in a reliable way.

?? What did value iteration networks do?
- Removed the need for any network.
- *Built a value-iteration step into a neural network, so the network could learn to plan.
- Replaced rewards with images.
- Solved the curse of dimensionality.
>> A planning computation was made part of the network so it could be trained end to end.

@@ hierarchical-planning
say: Hierarchical planning solves a big goal by first choosing a few large steps, then planning each large step in more detail, which keeps every search small.
mixup: Hierarchical planning is not just writing a to-do list. The to-do list is the output. The method is the way big steps are chosen, refined and checked, and it can fail if a big step looks fine but its detailed plan turns out to be impossible, which forces the planner back up a level.
real: In 1997 a bridge-playing program called Bridge Baron won the world computer bridge championship. Its play was driven by hierarchical task network planning, described by Stephen Smith, Dana Nau and Thomas Throop in 1998: instead of searching every possible card sequence, it used the kinds of plan that bridge players use, such as finessing or drawing trumps, and broke each into smaller steps.
 
## 1
Suppose you plan a trip to a conference in another country. You do not start by deciding which foot to put forward when leaving the house. You think in big steps first: get to the airport, fly, get to the hotel. Only then do you work out each big step: which taxi, what time, which gate. Each big step is a small, separate puzzle.

If you tried to plan the whole trip at once, down to every footstep, you would face millions of choices all mixed up. By planning in layers, you deal with a few choices at a time.

**Hierarchical planning** is this habit for machines. A robot told to "make a cup of tea" first decomposes the goal into "boil water", "put tea in a cup", "pour", and "wait". Each of these becomes its own small plan. The result is a full plan in which the big steps are filled in with small ones.

?? Why is planning in layers easier than planning every detail at once?
- It needs no goal.
- *Each big step becomes its own small problem, so far fewer choices have to be considered together.
- It makes the goal smaller.
- It avoids planning at all.
>> Splitting a long plan into parts keeps each search short.

## 2
**Hierarchical planning** builds a plan by repeatedly replacing an abstract task with a list of smaller tasks, until only actions the agent can actually carry out remain. The best-known form is **hierarchical task network (HTN) planning**.

- **Primitive tasks**: actions the agent can do directly (turn a valve, send a request).
- **Compound tasks**: goals that must be broken down ("travel to the hotel").
- **Methods**: recipes that say how to break down a compound task, with conditions for when each method applies.

A planner starts with the top-level task and applies methods until the whole plan consists of primitive tasks, checking conditions as it goes. If a method fails, it **backtracks** and tries another ([[backtracking]]).

**Where you meet it.** Robots, logistics and military planning, games (non-player characters that follow goals), and software agents that split a large job into subtasks ([[agent]]).

**What it is not.**

- It is not the same as [[classical-planning|planning by search]] over single actions, where the planner finds its own way. HTN planners are given knowledge about *how* big tasks are usually done.
- It is not guaranteed to find the best plan. It finds a plan the methods allow, which is only as good as the methods.
- It is not a single algorithm: the same word covers task networks, abstraction levels and learned skills.

**How to think about it.** Think of two trade-offs. First, **knowledge versus search**: methods encode human expertise, so the planner does less blind searching, but someone must write them. Second, **speed versus completeness**: using high-level steps makes planning dramatically faster, but a step can look fine on its own and be impossible when refined, which sends the planner back up. This is the same idea that makes a manager good: delegate big pieces, but check that the pieces fit. It is also the structure behind AI agents that break a request into sub-goals ([[planning]]).

?? What is a "method" in HTN planning?
- A single action.
- *A recipe for breaking a compound task into smaller tasks, with conditions for when it applies.
- A score for plans.
- A kind of robot.
>> Methods carry the expert knowledge of how big tasks are usually done.

## 3
**How much does it save?** Suppose a plan needs 100 steps and at each step there are 5 sensible choices. A flat search faces about $5^{100} \approx 7.9 \times 10^{69}$ possible plans, more than any computer could look through.

Now split the job into 10 sub-goals of 10 steps each, and plan each separately, so each needs about $5^{10} = 9{,}765{,}625$ options. The total work is about $10 \times 9.8 \text{ million} \approx 98 \text{ million}$, easy for a computer.

The saving comes from turning a product ($5^{10} \times 5^{10} \times \ldots$) into a sum ($5^{10} + 5^{10} + \ldots$). It only works if the sub-goals are fairly independent and the split is a good one.

**A plan by hand.** Top task: `travel(home, hotel)`.

| Compound task | Method | Becomes |
|---|---|---|
| `travel(home, hotel)` | by air (if far) | `go_to_airport`, `fly`, `go_to_hotel` |
| `travel(home, hotel)` | by car (if near) | `drive(home, hotel)` |
| `go_to_airport` | by taxi | `book_taxi`, `ride_taxi` |
| `go_to_airport` | by train | `walk_to_station`, `ride_train` |

Say the hotel is far, so the first method applies. The plan expands to `go_to_airport`, `fly`, `go_to_hotel`. Then `go_to_airport` expands (taxi), and so on, until all tasks are primitive: `book_taxi`, `ride_taxi`, `fly`, ...

**When it goes wrong.** If `book_taxi` cannot be done (no taxi available at that hour), the planner backtracks and tries the train method for `go_to_airport`. If neither works, it goes up a level and tries driving the whole way. Backtracking at a higher level is more expensive, since it throws away more work.

**Why people do it.** Psychologists have found that humans plan this way too: we hold a few big steps in mind and fill in the details when we get there.

?? In the 100-step example, why does splitting into 10 sub-goals help so much?
- It makes the plan shorter.
- *Searching 10 separate pieces costs a sum of small searches instead of one search whose size multiplies at every step.
- It removes the need for choices.
- It makes every step cheaper.
>> Ten searches of about 10 million options each are far smaller than one of about 10^70 options.

## 4
**A tiny HTN planner in Python.** It ignores the state and checks no conditions, to show only the structure; real planners check preconditions against a world state.

```python
primitives = {"book_taxi", "ride_taxi", "walk_to_station", "ride_train", "fly", "go_to_hotel"}
methods = {
    "travel":          [ ["go_to_airport", "fly", "go_to_hotel"] ],
    "go_to_airport":   [ ["book_taxi", "ride_taxi"], ["walk_to_station", "ride_train"] ],
}

def plan(tasks, is_ok=lambda p: True):
    if not tasks:
        return []
    first, rest = tasks[0], tasks[1:]
    if first in primitives:
        result = plan(rest, is_ok)
        return None if result is None else [first] + result
    for subtasks in methods[first]:               # try each method in turn
        result = plan(subtasks + rest, is_ok)
        if result is not None and is_ok(result):  # backtrack if a check fails
            return result
    return None

print(plan(["travel"]))
```

**Design points.**

| Approach | Idea | Example |
|---|---|---|
| HTN | Hand-written methods decompose tasks | SHOP2 (Nau and colleagues, 2003), a top performer in the 2002 international planning competition |
| Abstraction hierarchies | Plan first with simplified rules, then refine | ABSTRIPS (Sacerdoti, 1974) |
| Options and skills | Learned multi-step actions ([[reinforcement]]) | Sutton, Precup and Singh (1999) |
| MAXQ | Split a value function into sub-task parts | Dietterich (2000) |
| Task and motion planning | Symbolic plan on top, geometric planning below | Robot manipulation |
| LLM agents | A model proposes sub-goals; tools carry them out | [[agent-loop]], [[subagents]] |

**Practical issues.**

- **Writing methods** is the bottleneck. Keep them short, give each a clear applicability condition, and test them on example problems.
- **Interference.** Sub-plans can undo each other (one step uses the only taxi that another needs). Planners track *causal links* and check for threats.
- **Replanning.** The world changes during execution; good systems repair the plan at the lowest level that fixes the problem, instead of starting over.
- **Debugging.** Print the decomposition tree, and, when planning fails, which method conditions were unmet.

?? What happens in an HTN planner when a chosen method leads to a sub-task that cannot be done?
- It stops with no answer at once.
- *It backtracks and tries another method, possibly one level higher.
- It ignores the sub-task.
- It deletes the goal.
>> Failure sends the planner back to the last place where it had another choice.

## 5
**Origins.** ABSTRIPS (Sacerdoti, 1974) planned at several levels of detail. NOAH (Sacerdoti, 1975) and Tate's Nonlin (1977) introduced task networks. Erol, Hendler and Nau (1994) gave the theory of HTN planning and showed how its power compares to classical planning. Bridge Baron and SHOP2 demonstrated that the approach works at competition level and in practice.

**Hierarchy in reinforcement learning.** Options (Sutton, Precup and Singh, 1999) let a learner treat a multi-step behaviour as a single action. Learning *which* options to have, so that hierarchies emerge from experience, is a long-standing goal ([[rl-agents]]).

**Hierarchy and language models.** Huang and colleagues (2022) showed that a language model could break a high-level task such as "make breakfast" into a list of steps, which were then mapped to actions a simulated agent could execute. Ahn and colleagues (2022) in the SayCan work combined a language model's suggestions with a learned estimate of what a robot could actually do, so that plans stayed feasible. On the other side, Valmeekam and colleagues (2023) tested language models on standard planning problems and found that their plans were often invalid, and Kambhampati and colleagues (2024) argued for "LLM-Modulo" systems, where a language model proposes plans and external checkers verify them. The skills library in Voyager (Wang and colleagues, 2023), an agent in the game Minecraft, stores working sub-plans as reusable code, a modern take on methods.

**Open questions.**

- How to learn good methods and abstractions automatically, instead of writing them by hand.
- How to make language-model planners reliable by pairing them with verification ([[verification]], [[agent-loop]]).
- How to decide the right level of detail for each part of a plan, and when to replan.

?? What did Valmeekam and colleagues (2023) find about language models and planning?
- They plan perfectly.
- *Their plans were often invalid on standard planning problems.
- They cannot read the problems.
- They only plan in one language.
>> This is the motivation for pairing language models with external plan checkers.

@@ scheduling-time
say: Scheduling with time and resources decides when each task starts and which machine or person does it, so that deadlines are met and no machine does two things at once.
mixup: A schedule is not just an order of tasks. It also fixes start times and who does what, and it must respect how long things take and how many people or machines exist. Adding a worker does not always finish the job sooner, because tasks that depend on each other must still happen in order.
real: In May 1999 NASA's Deep Space 1 spacecraft ran a software system called Remote Agent, which, for the first time, let an AI planning and scheduling program take control of a spacecraft. The planner built a schedule of activities with deadlines and resource limits such as power, and the system carried it out and responded to simulated faults. The system was in control for about 29 hours from 17 May, and for six more hours on 21 May.
 
## 1
You are cooking a meal. The soup needs 30 minutes, the roast 60, the vegetables 15, and the pudding must be ready after the main course. You have two hobs and one oven. Everyone wants to eat at 7.

You cannot just list the dishes. You must work out *when* each starts, so that everything finishes together, using the two hobs and the oven without clashes. The roast must go in first, because it takes longest and the oven is a single resource. The vegetables go last, so that they are hot.

That is **scheduling**: deciding start times for tasks that take time, share limited resources, and have deadlines. Hospitals do it for operating theatres, airlines for crews and planes, factories for machines. The same ingredients appear every time: **tasks** with durations, **resources** with limits, **rules** about order, and a **goal** such as finishing as early as possible.

?? What does a schedule decide that a simple task list does not?
- What the tasks are.
- *When each task starts and which resource does it, within the limits of time and resources.
- Who wrote the tasks.
- How to change the goal.
>> A schedule assigns times and resources, not just an order.

## 2
**Scheduling with time and resources** extends [[classical-planning|planning]], which asks *which actions* to take, by asking *when* and *with what*.

**The ingredients.**

- **Tasks** (also called jobs or activities) with **durations**.
- **Precedence**: task B may not start until task A ends.
- **Resources** with **capacity**: a machine does one task at a time, or a team has three people.
- **Time windows and deadlines**: release times, due dates.
- An **objective**: minimise the finishing time (the **makespan**), lateness, cost, or the number of late jobs.

**Where you meet it.** Airline crew and aircraft rotations, hospital shift rosters, factory floors, school timetables, cloud job schedulers ([[cluster-schedulers]]), and calendar assistants.

**What it is not.**

- It is not just ordering. The same order can finish at different times depending on who does what.
- It is not only about speed. Fairness, cost, and resilience to delays often matter as much.
- It is not easy: most real scheduling problems are NP-hard ([[complexity]]).

**How to think about it.** A timetable is a [[csp|constraint problem]]: no two classes in one room at once, every teacher free, every deadline met. Scheduling adds *numbers*: start times are values on a time line, and the constraints compare sums of durations. So the tools are the ones from constraint solving: search with propagation ([[propagation]]), and when you want the *best* schedule, not just a feasible one, optimisation. The key picture is the **critical path**: the longest chain of dependent tasks. No amount of extra workers can make the whole job shorter than that chain.

?? What limits how fast a project can finish, however many workers there are?
- The number of tasks.
- *The critical path: the longest chain of tasks that must happen one after another.
- The colour of the schedule.
- The first task only.
>> Tasks in a chain cannot be done at the same time.

## 3
**A small project by hand.** Four tasks:

| Task | Takes | Must come after |
|---|---|---|
| A | 3 | none |
| B | 2 | A |
| C | 4 | A |
| D | 1 | B and C |

**With unlimited workers.** A starts at 0 and ends at 3. B and C both start at 3, and end at 5 and 7. D waits for the later of the two, 7, and ends at 8. The **makespan is 8**. The longest chain is A, C, D: $3 + 4 + 1 = 8$. That is the critical path. B has **slack**: it could start as late as 5 without delaying the finish.

**With one worker.** There is no overlap, so the time is the total, $3 + 2 + 4 + 1 = 10$. One order that works: A, B, C, D.

**With two workers.** B and C can run side by side. Makespan 8 again, the critical path length. A third worker does not help.

**Deadlines and order.** One machine, jobs with durations and due dates: A (3 hours, due at 4), B (2, due at 6), C (4, due at 12).

- Earliest due date first: A, B, C finish at 3, 5, 9. All on time.
- Order C, A, B: finish at 4, 7, 9. A is 3 late, B is 3 late.

Sorting by due date minimises the largest lateness on a single machine (Jackson's rule, 1955). For more machines or more rules, no such simple rule exists.

**A resource limit changes the answer.** If B and C both needed the one oven, they could not overlap, and the makespan would be 10 again, not 8.

?? In the project, why does a third worker not help?
- Workers are expensive.
- *The critical path A, C, D takes 8, and no schedule can beat the longest chain of dependent tasks.
- There are only three tasks.
- Task A is too long.
>> Extra workers can only speed up tasks that are not on the critical path.

## 4
**Modelling the project in OR-Tools CP-SAT**, the constraint solver from Google:

```python
from ortools.sat.python import cp_model

model = cp_model.CpModel()
tasks = {"A": 3, "B": 2, "C": 4, "D": 1}              # durations
start = {t: model.NewIntVar(0, 20, f"s_{t}") for t in tasks}
iv = {t: model.NewIntervalVar(start[t], d, start[t] + d, f"i_{t}")
      for t, d in tasks.items()}

model.Add(start["B"] >= start["A"] + 3)               # precedence
model.Add(start["C"] >= start["A"] + 3)
model.Add(start["D"] >= start["B"] + 2)
model.Add(start["D"] >= start["C"] + 4)
model.AddCumulative(list(iv.values()), [1] * 4, 2)    # two workers
makespan = model.NewIntVar(0, 20, "makespan")
model.Add(makespan >= start["D"] + 1)
model.Minimize(makespan)

solver = cp_model.CpSolver()
solver.Solve(model)                                   # makespan comes out as 8
```

Using `AddNoOverlap` instead of `AddCumulative` models a single worker and gives 10.

**The classic problem types.**

| Problem | Description |
|---|---|
| Job shop | Each job visits machines in a set order; machines do one job at a time |
| Flow shop | All jobs visit machines in the same order |
| Resource-constrained project scheduling | Tasks with precedence and shared resource pools |
| Rostering | Assign people to shifts with rules on rest, skills, fairness |
| Timetabling | Classes, rooms, teachers, times |

**Methods.**

- **Constraint programming and CP-SAT**: interval variables, global constraints (`NoOverlap`, `Cumulative`), clause learning ([[solvers]]).
- **Integer programming**: time-indexed or ordering formulations, strong when the objective is a cost.
- **Heuristics and local search** ([[local-search]], [[annealing]]): good schedules quickly for huge instances; no proof of optimality.
- **Dispatching rules**: simple priority rules (shortest job first, earliest due date) used live on factory floors.

**Failure modes and debugging.** A model that is infeasible: relax constraints one at a time to find the clash. Slow solves: add redundant constraints or symmetry breaking, give a good first solution, and set a time limit with a gap you can accept. Always check a solution against the original rules by an independent checker, since modelling errors are common.

?? Which OR-Tools constraint models "two workers who can work in parallel"?
- AddNoOverlap
- *AddCumulative with capacity 2
- Minimize
- NewIntVar
>> A cumulative constraint limits how much of a shared resource is in use at any time.

## 5
**History.** Gantt charts (from the early twentieth century) and the critical path method (developed in the late 1950s) made schedules visible and measurable. Jackson (1955) and Johnson (1954) gave the first optimal rules for simple cases. Later theory showed that general job-shop scheduling is NP-hard. Remote Agent (Muscettola and colleagues, 1998) put planning and scheduling on a spacecraft; in the years since, planners have scheduled observations for telescopes and rovers.

**Learning to schedule.** Mao and colleagues (2019) built Decima, which used reinforcement learning with graph neural networks to schedule data-processing jobs on clusters, and reported shorter average job completion times than hand-written heuristics on their workloads ([[cluster-schedulers]], [[gnn]]). Zhang and colleagues (2020) learned dispatching rules for job-shop scheduling with deep reinforcement learning, which generalised to larger instances than those in training.

**Scheduling and language models.** Everyday scheduling, such as finding a meeting time for several people, is often posed to language models in plain words. Zheng and colleagues (2024) introduced Natural Plan, a benchmark covering calendar scheduling, meeting planning and trip planning in natural language, and found that model performance fell sharply as problems grew larger and had more constraints. A common remedy is to let the language model translate the request into a formal model, and let a solver find the schedule ([[solvers]], [[tool-use]]).

**Real-world issues.** Schedules meet the real world, where tasks run late, people are ill, and machines break. Research on schedules that survive delays, on *online* scheduling, on repairing a schedule with minimal disruption, and on fairness in rosters, reflects this.

**Open questions.**

- How to schedule well under uncertainty about durations, and under changing demands.
- How to learn scheduling heuristics that come with quality guarantees.
- How to make assistants that reliably understand informal requests and produce valid schedules.

?? What pattern is recommended for assistants that must produce valid schedules?
- Ask the language model to guess a schedule.
- *Have the language model translate the request into a formal model and let a solver produce the schedule.
- Avoid scheduling entirely.
- Use random times.
>> The language model handles language; the solver guarantees the constraints are met.

@@ solvers
say: Industrial solvers are general-purpose engines that take a precise description of a decision problem, with choices, rules and a goal, and return the best (or a provably near-best) plan for things like flights, rosters and power grids.
mixup: A solver is not a machine-learning model that has seen similar cases. It is a search engine with mathematical guarantees: it can tell you the answer is optimal, or how far from optimal it might be. The hard work for a person is not running it but describing the problem correctly.
real: In 1945 the economist George Stigler asked: what is the cheapest diet that meets a person's nutritional needs? He tried a clever guess and found a diet costing $39.93 a year at 1939 prices. In 1947, once George Dantzig had invented the simplex method, a team at the US National Bureau of Standards solved the same problem exactly, by hand, with desk calculators, in roughly 120 person-days of work. The best diet cost $39.69, a little cheaper than Stigler's, and the problem became the standard first example of linear programming.
 
## 1
Imagine running a bakery. You have flour, sugar and an oven that works eight hours. Bread makes you 3 a loaf, cakes 2 each, and each uses different amounts of flour and oven time. How many of each should you bake to make the most money?

You could try a few combinations and take the best, but you would never be sure you had found the very best. Mathematicians worked out a way to describe problems like this exactly: *what you can change* (loaves, cakes), *the limits* (flour, oven time), and *what you want to make as large or small as possible* (money). Once it is written that way, a program called a **solver** can find the best answer, and can prove it is the best.

Airlines use solvers to decide which crew flies which plane. Power companies use them to decide which stations to run each hour. Delivery firms use them to plan routes. In each case the problem is bigger and the limits more complicated, but the idea is the same: describe it, and let the solver do the searching.

?? What does a solver need from you?
- A list of similar past answers.
- *A precise description: what can be chosen, what the limits are, and what to maximise or minimise.
- Nothing at all.
- A picture of the problem.
>> The solver searches for the best choice that satisfies every limit, given that description.

## 2
An **industrial solver** is software that finds the best solution to a problem described in a standard mathematical form. The common forms:

- **Linear programming (LP)**: choices are numbers that can take any value; limits and the goal are straight-line formulas. Fast and exact, even with millions of variables.
- **Mixed-integer programming (MIP)**: some choices must be whole numbers or yes/no (open this warehouse or not). Much harder, but modern solvers handle large cases.
- **Constraint programming (CP) and SAT-based solving**: choices with rich rules (no two flights in the same gate at once). See [[sat]] and [[scheduling-time]].
- **Nonlinear and convex optimisation**: curves instead of lines ([[convexity]]).

**Where you meet it.** Airlines, railways, power grids, supply chains, chip design, advertising auctions, and timetabling. Many everyday apps (delivery, ride-hailing) call solvers behind the scenes ([[routing-engines]]).

**What it is not.**

- It is not machine learning. It uses no training data. It reasons from the model you write.
- It is not magic: if the model leaves out a rule (a union agreement, a speed limit), the "optimal" plan will break it.
- It is not always fast. Many of these problems are provably hard ([[complexity]]), so solvers rely on clever search, and sometimes you accept a good answer with a stated gap from the best.

**How to think about it.** Solvers apply an idea you know from [[search]]: explore the space of choices, but with tools to throw away large parts of it. For LP, the tool is geometry: the best point lies at a corner of the region of allowed choices, so you only look at corners. For integer problems, **branch and bound** solves an easier version (allowing fractions), then splits on a fractional value and uses the easier answer as a bound to discard whole branches. For logic-style problems, **clause learning** remembers why a branch failed ([[backtracking]], [[propagation]]). The craft is *modelling*: turning the real world into variables, constraints and an objective, then checking the answer against reality.

?? Why is a solver's answer only as good as its model?
- Solvers make arithmetic mistakes.
- *The solver optimises exactly what is written; a rule left out of the model is not respected.
- Models are always too long.
- Solvers never use constraints.
>> The solver cannot know about limits that you have not told it.

## 3
**A linear program by hand.** A bakery makes $x$ loaves and $y$ cakes. Profit is $3x + 2y$. Flour limits $x + y \le 4$ (in units of a batch). Oven time limits $x + 3y \le 6$. Neither can be negative.

The allowed region is a polygon. The best point is at a corner. List the corners:

| Corner | $x$ | $y$ | Profit $3x + 2y$ |
|---|---|---|---|
| Nothing | 0 | 0 | 0 |
| Only loaves | 4 | 0 | 12 |
| Both limits bind | 3 | 1 | 11 |
| Only cakes | 0 | 2 | 4 |

(Check $(3, 1)$: $3 + 1 = 4$ and $3 + 3 \times 1 = 6$, so both limits are met exactly.)

The best is **4 loaves, 0 cakes, profit 12**. This is what the simplex method does: move from corner to corner, always improving, until none improves. Because the allowed region is convex, a corner that cannot be improved is the best overall, so the answer is proved optimal.

**Whole numbers make it harder.** Maximise $x + y$ with $2x + 2y \le 3$ and $x, y$ whole numbers. Ignoring the whole-number rule gives 1.5 (for example $x = 1.5$, $y = 0$). Real answer with whole numbers is 1. A branch-and-bound solver does: solve the relaxed problem (1.5); split into "$x \le 1$" and "$x \ge 2$"; the second is impossible; the first gives at most 1 for $x$ plus a fractional $y$, and so on until all pieces are explored. The relaxed value is always an *upper bound*, so when the best whole-number answer found equals the bound, the search ends with a proof.

**The size.** Stigler's diet had 77 foods and 9 nutrients, and took a team of people months of calculation. A laptop solves it in a blink; modern solvers solve LPs with millions of variables.

?? Why does the simplex method only need to look at corners?
- Corners are the biggest points.
- *With straight-line limits and goal, the best point of the allowed region is always at a corner.
- It is faster to draw corners.
- Corners have whole numbers.
>> A straight-line objective over a convex polygon peaks at a vertex.

## 4
**Modelling in code** with Google OR-Tools (using the open GLOP solver for LP):

```python
from ortools.linear_solver import pywraplp

solver = pywraplp.Solver.CreateSolver("GLOP")
x = solver.NumVar(0, solver.infinity(), "loaves")
y = solver.NumVar(0, solver.infinity(), "cakes")
solver.Add(x + y <= 4)
solver.Add(x + 3 * y <= 6)
solver.Maximize(3 * x + 2 * y)
solver.Solve()
print(x.solution_value(), y.solution_value(), solver.Objective().Value())   # 4.0 0.0 12.0
```

For whole-number choices, use `solver.IntVar(...)` and a MIP solver such as `"SCIP"`, or use CP-SAT.

**The main tools.**

| Tool | Notes |
|---|---|
| Gurobi, CPLEX, FICO Xpress | Commercial MIP solvers, strongest on hard instances |
| HiGHS, SCIP, CBC | Open source LP and MIP |
| OR-Tools (CP-SAT, routing) | Free; excellent for scheduling and routing |
| Timefold (formerly OptaPlanner) | Rostering and planning with local search |
| Z3, cvc5 | SMT solving, for logical and verification problems |
| CVXPY | Python modelling for convex problems |

**What is inside a MIP solver.** Simplex or interior-point methods for the relaxed problems; **presolve** to simplify the model; **cutting planes** that cut off fractional solutions without removing whole-number ones; **branching rules** to pick which variable to split on; **primal heuristics** to find good solutions early; and parallel search. Typical output includes the **best bound** and the **gap** between it and the best solution found; stopping at a 1% gap is common in practice.

**Practical modelling habits.**

- Use meaningful, consistent units; badly scaled numbers (a million next to 0.001) cause trouble.
- Prefer tight formulations: a bigger model with strong constraints can solve faster than a small, loose one.
- Avoid the "big-M" trick when you can, or choose the smallest valid M.
- Check infeasible models by finding a minimal set of clashing constraints.
- Test the solver's output against a simple hand rule.

**Failure modes.** Wrong model, missed rules, numerical errors, solves that never finish, and answers that are optimal for the model but not for reality (data errors). Always run the plan past the people who will carry it out.

?? What does the "gap" reported by a MIP solver tell you?
- How many variables are unused.
- *How far the best plan found could be from the best possible plan, using the best bound.
- How long the solver took.
- The number of constraints.
>> The best bound limits how good any plan could be, so the gap limits how much better one could exist.

## 5
**History.** Kantorovich (1939) and Dantzig (1947) founded linear programming. Karmarkar (1984) introduced a practical interior-point method, a different route through the inside of the region. From the 1990s, advances in cutting planes, presolve and heuristics made MIP solvers dramatically faster, independent of faster computers.

**Machine learning inside solvers.** Bengio, Lodi and Prouvost (2021) survey how learning can help combinatorial optimisation: for example, learning which variable to branch on (Gasse and colleagues, 2019, used graph neural networks to imitate a strong but slow branching rule) or predicting good partial solutions. Results are mixed, and the best commercial solvers are still mainly classical, with learned parts in specific places.

**Language models in front of solvers.** The hard step for users is writing the model. Ramamonjison and colleagues (2022) ran the NL4Opt competition on turning word problems into optimisation models, and AhmadiTeshnizi, Gao and Udell (2023) built OptiMUS, a system in which a language model formulates a problem and writes solver code, with a solver doing the optimising. Current systems work on textbook-sized problems and are far less reliable on large, messy ones, where a silent modelling mistake is costly ([[verification]], [[tool-use]]).

**Hardware and scale.** Work continues on running LP and MIP on GPUs and on solving very large instances in the cloud. First-order methods for huge LPs, which trade precision for scale, are one area of recent interest.

**Open questions.**

- How to make learned guidance in solvers dependable, and generalise to new problem families.
- How to turn plain-language requests into correct models, and verify that the model matches the intention.
- How to handle uncertainty in data (demand, prices, failures) without making models intractable.

?? What is the main problem with having a language model formulate an optimisation model for you?
- It cannot write code.
- *A silent modelling mistake leads to a plan that is optimal for the wrong problem, and it can be hard to notice.
- It always finds the global best.
- It removes the solver.
>> The solver faithfully optimises whatever model it is given, right or wrong.

@@ search-limits
say: In most search problems the number of possibilities grows explosively with size, so time and especially memory, not cleverness, set the limit on what can be solved exactly.
mixup: A faster computer does not rescue an exploding search. When the possibilities multiply at every step, a machine a thousand times faster only lets you look a little further ahead. The usual way forward is not more speed but less search: better ordering, pruning, guesses and abstraction.
real: In 2007 Jonathan Schaeffer and his team at the University of Alberta announced that they had solved the game of checkers: with perfect play from both sides, it is a draw. The game has about 500 billion billion (5 times 10 to the 20) possible positions, and the computations, run on many machines, had begun in 1989 and took years. It was the largest game solved by search at the time, and it needed clever pruning and large disks of stored results.
 
## 1
Take a coin. Flip it once: two outcomes. Flip it twice: four. Ten times: 1,024. Thirty times: more than a billion. Each extra flip *doubles* the number of possibilities. The growth does not feel big at first, then it is suddenly beyond anything you can count.

Search has the same shape. If, at every step, you have 10 choices, then looking one step ahead means 10 possibilities, two steps 100, three steps 1,000. Looking 20 steps ahead means a hundred billion billion. A computer that checks a billion possibilities a second would need over three thousand years.

That is why search eventually *runs out of room*. It does not run out because the programmer was careless. The number of possibilities simply grows faster than any computer can keep up with. And before you run out of time, you often run out of **memory**: space to remember all the places you still have to visit.

?? Why does a faster computer help only a little when search explodes?
- Computers cannot count.
- *Each extra step multiplies the number of possibilities, so ten times the speed buys only about one more step.
- Speed has no effect.
- The search stops by itself.
>> When growth is exponential, speed gains are tiny compared with the growth.

## 2
The **combinatorial explosion** is the rapid growth in the number of states a search must consider as a problem gets bigger. If each step has $b$ choices (the **branching factor**) and the answer lies $d$ steps down (the **depth**), a blind search may need to look at about $b^d$ states.

**Where you meet it.** Every planner, puzzle solver and game engine hits this wall. Chess has more possible games than atoms in the observable universe (Shannon's estimate of about $10^{120}$ is the "Shannon number"). The Rubik's Cube has about $4.3 \times 10^{19}$ positions. And [[reasoning|reasoning models]] that explore many lines of thought face it too.

**Two limits, not one.**

- **Time**: the number of states to check.
- **Memory**: the number of states to *remember*. Breadth-first search must keep a whole level in memory, and that is usually the first thing to break ([[bfs-dfs]], [[memory-hierarchy]]).

**What it is not.**

- It is not a sign of bad programming. For many problems, no method is known that avoids exponential growth in the worst case ([[complexity]], [[big-o]]).
- It is not the same as a slow program. A slow program can be sped up by a constant factor; an exponential one cannot.
- It is not the end. Real problems usually have structure that clever methods exploit.

**How to think about it.** A search problem has a **size** (how many states exist) and a **budget** (how many you can afford to touch). When size is exponential, the only reasonable ways forward are to *look at fewer states*: use a good [[heuristics|heuristic]] to look at promising ones first ([[astar]]); prune ones that cannot matter ([[alpha-beta]]); break the problem into independent parts ([[hierarchical-planning]]); settle for a good answer instead of the best; or give the search more time on harder cases, as reasoning models do at answer time.

?? What are the two main limits that search runs into?
- Colour and size.
- *Time (states to check) and memory (states to remember).
- Cost and fame.
- Speed and weather.
>> Memory often fails before time, because the frontier must be stored.

## 3
**Growth by hand.** Suppose each step has $b = 10$ choices. How many states at depth $d$?

| Depth $d$ | States ($10^d$) | Time at $10^7$ states/s | Memory at 100 bytes/state |
|---|---|---|---|
| 6 | 1 million | 0.1 s | 100 MB |
| 8 | 100 million | 10 s | 10 GB |
| 10 | 10 billion | about 17 minutes | 1 TB |
| 12 | 1 trillion | about 28 hours | 100 TB |
| 14 | 100 trillion | about 116 days | 10 PB |

(Check: $10^{10} / 10^7 = 1000$ s, about 17 minutes. $10^{14} / 10^7 = 10^7$ s, about 116 days.)

Two lessons. First, the **memory** column breaks first: at depth 10 you need a terabyte, which is more than most machines have in memory, while 17 minutes of computing is perfectly bearable. Second, each two extra steps multiplies everything by 100.

**A faster computer.** Make the machine 1,000 times faster. With $b = 10$, the depth you can reach in the same time rises by only $\log_{10} 1000 = 3$ steps. With $b = 2$, it rises by about 10 steps; with a larger $b$, even less. Speed buys a *constant number of steps*, not a multiple.

**Cutting the branching factor.** If a good ordering or pruning cuts $b$ from 10 to 3, then depth 14 needs $3^{14} \approx 4.8$ million states, not $10^{14}$. That is a factor of twenty million, far beyond any hardware gain. Reducing $b$ is far more powerful than speeding up the checking.

**Check yourself.** If $b = 2$ and the answer is 40 steps down, how many states? $2^{40} \approx 10^{12}$, a trillion.

?? In the table, why does memory run out before time?
- Memory is always smaller than a disk.
- *At depth 10 you need about a terabyte to remember the states, while the computing takes only about 17 minutes.
- Time is infinite.
- Computers do not use memory for search.
>> Each state must be stored for as long as it might be needed, so the frontier grows as fast as the search itself.

## 4
**Counting before you start.** A quick estimate saves a lot of pain:

```python
def estimate(b, d, per_second=1e7, bytes_per_state=100):
    states = b ** d
    return {"states": states,
            "seconds": states / per_second,
            "gigabytes": states * bytes_per_state / 1e9}

print(estimate(10, 10))    # about 1e10 states, 1000 s, 1000 GB
```

**Ways to cope**, from the most to the least general:

| Technique | What it does | Cost |
|---|---|---|
| Heuristic search (A*, IDA*) | Looks at promising states first | Needs a good estimate |
| Pruning (alpha-beta, branch and bound) | Discards states that cannot help | Needs bounds |
| Memory-bounded search | IDA* and depth-first variants trade time for memory (Korf, 1985) | Repeated work |
| Pattern databases and tables | Pre-compute solutions to parts of the problem | Disk and set-up time |
| Abstraction and decomposition | Solve a simpler or smaller problem | May lose optimality |
| Bidirectional search | Search from both ends and meet; $2 b^{d/2}$ instead of $b^d$ | Needs a known goal |
| Randomised and anytime methods | Return the best answer so far when time runs out | No guarantee |
| Parallel and distributed search | Spread states across machines | Communication |

**Memory in practice.** Search programs often fail on memory, so use compact state encodings (bit-packing), store only what you must, and use **hash tables with replacement** for repeated states. Keep an eye on cache behaviour: a search that fits in fast cache can run many times faster than one that spills to main memory ([[memory-hierarchy]]).

**Warning signs and debugging.** Profile node counts per depth; if the ratio from level to level is steady, the growth is exponential and you can extrapolate how far you will get. If the program slows suddenly, it has probably started to swap memory to disk ([[virtual-memory]]). Measure the **effective branching factor** of your search to see how well a heuristic works.

**Famous solved cases.** Checkers (Schaeffer and colleagues, 2007) needed heavy pruning and disk-based tables; the Rubik's Cube was shown to need at most 20 moves from any position (Rokicki, Kociemba, Davidson and Dethridge, 2010), by cutting the positions into classes and using a large amount of donated computer time.

?? What does bidirectional search change about the cost?
- It makes the cost zero.
- *It searches from both ends, so each side only goes half the depth, giving about 2 × b^(d/2) instead of b^d states.
- It doubles the memory only.
- It removes the goal.
>> Two half-depth searches are exponentially cheaper than one full-depth search.

## 5
**Foundations.** Shannon (1950) estimated chess's size and argued that a computer would need to search selectively. Early AI treated the explosion as the central difficulty, which led to heuristic search (Hart, Nilsson and Raphael, 1968), memory-bounded variants (Korf, 1985), and the theory of NP-completeness (Cook, 1971; Karp, 1972), which suggests that for a large class of problems no general escape exists ([[complexity]]).

**Scaling search with learning.** AlphaGo and AlphaZero used neural networks to estimate how good a position is and which moves look promising, which reduced the effective branching factor drastically, so that Go, with about 250 legal moves per position, became tractable. Jones (2021) measured how the strength of board-game programs trades off between training compute and search at play time, finding a smooth relation: more thinking time can stand in for a larger model, and the reverse.

**The same trade in language models.** Reasoning models spend extra computation at answer time, generating long chains of thought or many candidate answers. Snell and colleagues (2024) studied how to use a fixed amount of such test-time compute best, and found that for some problems a smaller model with more thinking could beat a much larger model, with the best strategy depending on how hard the question is. Brown and colleagues (2024) showed that simply sampling many answers and picking among them with an automatic checker improved success rates on coding and maths tasks, with gains continuing over several orders of magnitude of samples ([[test-time-compute]], [[scaling]]). These results are the explosion and its cures, in a new setting: more search helps, with diminishing returns, and good guidance and verification make each unit of search worth more.

**Open questions.**

- How to decide automatically how much search a given problem deserves.
- How to build verifiers and value estimates good enough to guide very large searches over language-model "thoughts".
- Whether there are fundamentally different approaches that avoid exponential growth on problems we care about.

?? What did Snell and colleagues (2024) find about test-time compute?
- Bigger models always win.
- *For some problems, spending more thinking time with a smaller model can beat a much larger model, depending on difficulty.
- Thinking time has no effect.
- Test-time compute is free.
>> Search at answer time can substitute for model size, in the right proportion.

@@ rule-engines
say: A rule engine applies thousands of if-then business rules consistently to every case, which makes decisions about credit, claims, tax and pricing fast, repeatable and explainable.
mixup: A rule engine is not an old-fashioned AI that has been replaced by machine learning. It is software for making rule-governed decisions consistently, and where the rules come from law, policy or contract, being able to point at the rule is a requirement, not a limitation.
real: The Rete algorithm, devised by Charles Forgy at Carnegie Mellon for his 1979 thesis and published in 1982, made it practical to run thousands of rules over many facts. Instead of re-checking every rule after every change, it keeps a network of partial matches and updates only what changed. Rete, and its descendants, run inside many commercial business-rule systems used for pricing, insurance and fraud checks.
 
## 1
Think of a bank clerk with a thick policy manual. "If the applicant is under 18, decline." "If the monthly income is at least three times the repayment, approve." "Otherwise, send it to a senior colleague." The clerk reads each case and applies the rules. Every clerk with the same manual gives the same answer to the same case.

Now imagine that manual has 5,000 rules, changes every month, and has to be applied to a million cases a day, with a record of which rule decided each one. A person cannot do that. A **rule engine** can. It holds the rules in a form the computer understands, takes in the facts of each case, works out which rules apply, and returns a decision along with the rules that led to it.

The big attraction is *consistency and explanation*: the same case always gets the same answer, and you can point at the rule that produced it.

?? What is the main attraction of a rule engine?
- It learns from data automatically.
- *It applies the same rules the same way to every case and can show which rule decided.
- It never needs updating.
- It can invent new rules.
>> Consistency and traceability are exactly what regulated decisions need.

## 2
A **rule engine** (or business rules engine) is software that evaluates a set of **rules**, each of the form *when these conditions hold, then do this*, against the **facts** of a case, and produces decisions.

**Parts.**

- **Rule base**: the rules, kept separate from the application code so that policy experts can change them without a software release.
- **Working memory**: the facts of the case in hand.
- **Inference engine**: finds which rules match and fires them, using forward chaining ([[chaining]]) in most cases.
- **Conflict resolution**: decides what to do when several rules match, by priority, specificity or order.

**Where you meet it.** Banks and insurers (eligibility, pricing, fraud screening), governments (benefits and tax rules), telecoms (billing and plans), healthcare (coding and claims), and compliance checks. Rule engines usually run as a service that other programs call over an interface ([[apis]]).

**What it is not.**

- Not a learned model. It will not discover a pattern no one wrote down.
- Not arbitrary programming. The point is that rules are readable and changeable by non-programmers, and that each firing can be logged.
- Not obsolete. The best systems pair them with learned models: a model scores risk; rules enforce policy limits and legal requirements.

**How to think about it.** Rules and models have opposite strengths. A model is good where nobody can write the rule ("is this image a cat?"). A rule is good where someone *must* be able to state, defend and change the logic ("do not lend to under-18s"). So think of a rule engine as the part of a system that holds the *commitments*: the things the organisation has promised or the law demands. This is why rule engines now sit beside language models as guardrails ([[guardrails]]): the model proposes, the rules decide what is allowed. The older, grander ambition of rule-based AI is told in [[expert-systems]], and the ways of checking rules are covered in [[rule-testing]].

?? Why are rule engines still used alongside machine-learning models?
- Models cannot compute anything.
- *Rules hold policies and legal limits that must be stated, defended and changed by people, which models cannot guarantee.
- Rules are always more accurate.
- Models are banned.
>> Models find patterns; rules enforce commitments.

## 3
**Three rules, three applicants.** A tiny loan screen:

| Priority | Rule | Condition | Decision |
|---|---|---|---|
| 100 | `minor` | age under 18 | decline |
| 50 | `affordable` | income at least 3 times repayment | approve |
| 0 | `default` | always | refer to a person |

Apply it to three cases.

| Case | Age | Income | Repayment | Rules that match | Winner (highest priority) |
|---|---|---|---|---|---|
| 1 | 17 | 5,000 | 1,000 | `minor`, `affordable`, `default` | `minor`: **decline** |
| 2 | 30 | 4,000 | 1,000 | `affordable`, `default` | `affordable`: **approve** |
| 3 | 30 | 2,500 | 1,000 | `default` | `default`: **refer** |

Case 1 shows **conflict resolution**: two rules match, with opposite answers, and the priority settles it. Without that, the result would depend on the order of the rules.

(Check case 2: $3 \times 1{,}000 = 3{,}000 \le 4{,}000$, so affordable. Case 3: $3{,}000 > 2{,}500$, so not.)

**How rules chain.** Rules can add facts that other rules use. Rule 1: if a customer has missed two payments, mark them "high risk". Rule 2: if high risk and the loan is over 10,000, require a guarantor. The second rule fires only after the first has added its fact, which is forward chaining.

**How many pairs could clash?** With 1,000 rules there are $1{,}000 \times 999 / 2 = 499{,}500$ pairs of rules that might interact. This is why large rule sets are hard to keep consistent, and why tools to find conflicts and gaps are valuable.

?? In case 1, why is the decision "decline" even though the applicant can afford the loan?
- The engine made an error.
- *The `minor` rule has the highest priority, so it wins when several rules match.
- Rules are applied alphabetically.
- Income is ignored.
>> Conflict resolution by priority puts the legal rule first.

## 4
**A minimal engine in Python.**

```python
rules = [
    {"name": "minor",      "when": lambda a: a["age"] < 18,                      "then": "decline", "priority": 100},
    {"name": "affordable", "when": lambda a: a["income"] >= 3 * a["repayment"],  "then": "approve", "priority": 50},
    {"name": "default",    "when": lambda a: True,                               "then": "refer",   "priority": 0},
]

def decide(applicant):
    fired = [r for r in rules if r["when"](applicant)]
    winner = max(fired, key=lambda r: r["priority"])
    return winner["then"], [r["name"] for r in fired]     # decision and audit trail

print(decide({"age": 30, "income": 4000, "repayment": 1000}))   # ('approve', ['affordable', 'default'])
```

**Real engines add** an efficient matching network (**Rete**, Forgy, 1982), many rules over many facts, rule groups and versions, and **audit logs** of every decision.

**Representations.**

| Format | Notes |
|---|---|
| Decision tables (DMN, a standard from the Object Management Group) | Rules as a table, with "hit policies" such as unique, first or priority; readable by business staff |
| Production rules (Drools, CLIPS, IBM ODM, FICO Blaze) | `when ... then ...`, forward chaining with Rete |
| Policy languages (Open Policy Agent's Rego) | Rules for access and configuration checks |
| Logic programming (Prolog, Datalog) | Backward or bottom-up inference ([[chaining]]) |

**Engineering issues.**

- **Rule conflicts and gaps**: check that every case gets exactly one decision.
- **Order dependence**: results should not depend on rule order unless priorities say so.
- **Rule sprawl**: rules that nobody understands. Give each rule an owner, a reason and an expiry or review date.
- **Versioning**: record which rule version made each decision, to explain it later ([[release-versioning]]).
- **Performance**: Rete trades memory for speed; huge rule sets may need partitioning.
- **Testing**: keep a library of cases with expected decisions, and run it for every change ([[rule-testing]]).

**Debugging.** Log which rules matched and which fired for each case; the audit trail is your debugger.

?? What does a decision-table "hit policy" specify?
- The colour of the table.
- *What to do when several rows match, such as take the first, require exactly one, or collect all.
- How fast the engine runs.
- Who owns the rules.
>> Hit policies are the table version of conflict resolution.

## 5
**Production systems and Rete.** Production-rule systems grew out of Newell and Simon's studies of human problem solving in the 1960s and 1970s. Forgy's Rete (1982) and the OPS5 language made large rule sets fast. In business, rule engines spread through the 1990s and 2000s as "business rules management".

**Rules as code.** A growing movement writes laws and policies in machine-readable form alongside the text. The OECD (2020) described "rules as code" experiments in several governments, aiming to make legislation testable and to give citizens consistent answers. A caution from experience is that rules written by people can embed mistakes at scale, and public decision systems need appeal routes and human oversight ([[ai-law]], [[audits]]).

**Rules and language models.** Rebedea and colleagues (2023) described NeMo Guardrails, a toolkit in which programmable rules constrain what a language model may say or do. Pan and colleagues (2023) proposed Logic-LM, in which a language model translates a reasoning problem into formal logic and a symbolic solver does the reasoning, which improved accuracy on several logical-reasoning benchmarks. The common pattern is a learned component for fuzzy language and a rule component for guarantees ([[guardrails]], [[tool-permissions]]).

**Learning rules.** Another thread tries to *extract* rules from data or from policy documents, using models to propose rules which people then review. The risk is that a plausible but wrong rule is silently adopted.

**Open questions.**

- How to keep very large rule sets consistent and understandable as they change.
- How to verify that rules extracted by a model from legal text match the law.
- How to combine rules and learned models so that hard limits are always respected, and explanations stay faithful.

?? What pattern do NeMo Guardrails and Logic-LM share?
- They remove rules completely.
- *A learned model handles flexible language while rules or a solver supply the guarantees.
- They only work for images.
- They replace the language model with a spreadsheet.
>> Pairing fuzzy understanding with strict rules is the common design.

@@ expert-systems
say: Expert systems were the 1980s attempt to capture a specialist's knowledge as if-then rules a computer could apply; some paid for themselves, but most proved costly to build and brittle to maintain.
mixup: Expert systems did not fail because rules cannot reason. Several were as good as human specialists on narrow tasks. They faded because gathering the rules was slow, the rules broke on cases outside their narrow area, and every new rule could clash with old ones. Rule systems themselves are still in daily use.
real: In 1979 a Stanford team led by Victor Yu published a blinded evaluation of MYCIN, a program of several hundred rules, built by Edward Shortliffe and colleagues, that advised on antibiotics for blood infections. Outside specialists compared its recommendations with those of Stanford doctors on 10 real cases. MYCIN's advice was rated acceptable about 65% of the time, against 42.5% to 62.5% for five Stanford faculty specialists. Yet it was never used on patients, because of the cost of putting it into practice, legal questions and the long typed sessions it needed.
 
## 1
Suppose the best mechanic at a garage is about to retire. The owner wants to keep what she knows. So he sits with her for months. "When the engine coughs on a cold start, and the battery is fine, what do you check first?" She answers; he writes it down as a rule: *if the engine coughs on cold start and the battery is fine, check the fuel pump*. After a thousand such rules, he builds a program that asks a customer questions and applies the rules. A junior mechanic can now diagnose faults almost as well as the expert.

That was the dream of the **expert system** in the 1980s: bottle the expertise of a rare specialist in rules, then run it anywhere, for anyone.

It worked, for narrow jobs. But collecting the rules took months of interviews, the experts often could not explain what they actually did, and the system gave silly answers as soon as a case fell outside what the rules covered.

?? What was an expert system trying to do?
- Replace all computers.
- *Capture a specialist's knowledge as rules that a program could apply to new cases.
- Learn from millions of examples.
- Design faster chips.
>> It was knowledge written down by people, then applied by machine.

## 2
An **expert system** has three parts:

- A **knowledge base**: if-then rules written with a domain expert, and facts.
- An **inference engine**: applies the rules, by forward or backward chaining ([[chaining]]). This is a [[rule-engines|rule engine]].
- A **user interface** with an **explanation facility**: it asks questions, and can answer "why do you ask?" and "how did you conclude that?" by showing the rules used.

**The famous ones.**

- **DENDRAL** (Stanford, from the 1960s) inferred the structure of organic molecules from mass-spectrometer data.
- **MYCIN** (Stanford, 1970s) advised on infections, and attached confidence numbers to conclusions.
- **XCON, or R1** (Carnegie Mellon and Digital Equipment, 1980) configured computer orders, and became a commercial success with thousands of rules.

**Where you meet them today.** Rule-based decision support lives on in medical coding, credit decisions, tax software, equipment diagnosis and troubleshooting guides. The label "expert system" fell out of fashion, but the technique did not.

**What it is not.** Not a learning system: it knows only what people typed in. Not understanding: it applies rules with no sense of what they mean, so it cannot notice when a case is unusual.

**How to think about it.** The expert-system boom and bust is a lesson in where *knowledge* comes from. The method was sound, but its supply of knowledge was a person, one rule at a time. This is called the **knowledge acquisition bottleneck** ([[knowledge-engineering]]). Rules also were **brittle**: at the edge of their area, they did not degrade gracefully, they simply fell off a cliff. And as the rule base grew, rules interacted, so maintenance cost rose faster than the number of rules. Machine learning took the other path, getting the knowledge from data. Today's language models, which absorb broad knowledge from text, are a partial answer to the bottleneck, though they bring unreliability of their own.

?? What is the "knowledge acquisition bottleneck"?
- Computers being too slow.
- *The slow, costly work of getting experts to state their knowledge as rules.
- A shortage of rule engines.
- A bug in the interface.
>> People supplied the knowledge one rule at a time, which limited how far systems could grow.

## 3
**Uncertainty in rules, by hand.** Real experts are not certain. MYCIN attached a **certainty factor** (CF) between 0 and 1 to each rule's conclusion.

Two rules support the same conclusion, "infection is bacterial":

- Rule A: if the stain shows a certain organism, conclude bacterial with CF 0.6.
- Rule B: if the patient has a fever and a high white-cell count, conclude bacterial with CF 0.4.

When two positive pieces of evidence agree, MYCIN combined them as

$$CF = CF_1 + CF_2 \times (1 - CF_1) = 0.6 + 0.4 \times 0.4 = 0.76$$

So two moderately convincing rules make a fairly convincing case, and the result never passes 1. (Check: swapping the order gives $0.4 + 0.6 \times 0.6 = 0.76$, the same.)

**Brittleness, by example.** An expert system for diagnosing car faults has no rule about electric cars. Asked about an electric car with a "won't start" problem, it will still ask about spark plugs and fuel pumps, because it has no idea that those do not exist. It does not know the boundary of what it knows.

**Maintenance, by counting.** With $n$ rules, there are $n(n-1)/2$ pairs that might interact. For 1,000 rules that is 499,500. A new rule added late in the project may contradict one added two years earlier by a different person. Rule 1,001 costs far more to add than rule 11.

**What worked.** Narrow tasks, expert willing to help, rules that seldom changed, and cases that fit the rules. XCON's job of configuring orders from a fixed parts catalogue fit well, until the catalogue changed faster than the rules could be updated.

?? Why did adding the 1,001st rule cost much more than adding the 11th?
- Rules got longer.
- *It could clash with any of the 1,000 earlier rules, which all had to be checked.
- People got bored.
- The computer slowed down.
>> Potential interactions grow with the square of the number of rules.

## 4
**Certainty factors in code.**

```python
def combine(cf1, cf2):
    """MYCIN-style combination of two positive certainty factors."""
    return cf1 + cf2 * (1 - cf1)

print(combine(0.6, 0.4))     # 0.76
```

Modern analyses showed that certainty factors are not true probabilities and can give odd results when evidence is correlated, which motivated the move to [[bayes-nets|Bayesian networks]] (Pearl, 1988).

**Building one (the process).**

1. **Choose a narrow, valuable task** where experts agree and cases repeat.
2. **Elicit knowledge**: interviews, think-aloud sessions on real cases, and examples of mistakes ([[knowledge-engineering]]).
3. **Write rules**, one idea per rule, with a name, a source and an owner.
4. **Test on real cases** with experts judging blind ([[rule-testing]]).
5. **Maintain** with a review process; retire rules that are never used.

**Engineering lessons that survive.**

| Lesson | Why |
|---|---|
| Keep rules separate from code | Experts can read and change them |
| Keep an explanation trail | Trust, debugging, regulation |
| Fence the scope | Detect cases the system was not built for and hand them to a person |
| Combine with data | Use learned models to rank or suggest, and rules to enforce |
| Monitor | Log decisions and review the surprises |

**Tools.** CLIPS (NASA), Drools, Prolog, and decision tables (DMN) are still in use. The knowledge base project Cyc (Lenat, from 1984) tried to write down common-sense knowledge by hand; it grew to millions of assertions, but did not become the foundation of general AI that its founders hoped.

**Failure modes.** Silent brittleness, stale rules, hidden conflicts, and the "last expert left" problem where nobody understands the rules any more. Debug by replaying logged cases and finding which rule fired.

?? Why were certainty factors later criticised?
- They used numbers.
- *They are not true probabilities and can give odd results when pieces of evidence are not independent.
- They were too accurate.
- They required images.
>> Bayesian networks gave a principled way to combine evidence.

## 5
**Rise and fall.** DENDRAL (Feigenbaum, Buchanan, Lederberg and others, from 1965), MYCIN (Shortliffe, 1970s) and R1 (McDermott, 1980 to 1982) showed that rule-based systems could match experts in narrow fields. In the 1980s companies invested heavily, and a market for specialised Lisp computers grew. When that market collapsed in the late 1980s and the systems proved expensive to maintain, interest fell, a period often called the second "AI winter". Hype was part of it: promises went well beyond what rules could deliver.

**What survived.** Rule engines inside business systems ([[rule-engines]]), decision tables, and clinical decision support. The ideas of explanation, separate knowledge and audit trails remain standard. Yu and colleagues' 1979 evaluation of MYCIN also set a model for testing medical AI against specialists, blinded and on real cases ([[evals]]).

**The revival question.** Language models can read manuals, policies and case notes and answer in fluent text, which seems to remove the knowledge bottleneck: no one has to write each rule. But they bring their own problems: made-up answers ([[hallucination]]), no firm boundary of competence, and weak explanations. Lenat and Marcus (2023) argued that the strengths of rule-based knowledge systems such as Cyc, namely explicit reasoning with explanations, are what language models still lack, and that a hybrid is needed. A practical version is a language model that drafts rules from policy documents, with experts checking them, and a rule engine that applies them reliably.

**Open questions.**

- Can models extract and maintain large rule bases from text accurately enough to be trusted for regulated decisions?
- How can a system know the boundary of its competence and hand off safely?
- How should explanations produced by a model be checked against what the system actually did ([[faithfulness]])?

?? What do Lenat and Marcus (2023) argue?
- Language models make rule systems obsolete.
- *The explicit, explainable reasoning of knowledge systems such as Cyc is what language models lack, so a hybrid is needed.
- Cyc was a complete success.
- Rules should never be used.
>> The strengths of the two approaches complement each other.

@@ routing-engines
say: A routing engine is planning offered as a service: you send a start, an end and some preferences over an API, and it returns the best route in milliseconds, using a road network prepared in advance.
mixup: A routing engine does not search the whole map from scratch for each request, and the "best" route is not just the shortest. It uses a map that was preprocessed ahead of time, so queries touch only a tiny part of it, and it optimises a cost, usually travel time, that includes speeds, turns and sometimes live traffic.
real: In 2020 DeepMind and Google Maps reported that they had added a graph neural network to the system that predicts how long a journey will take. The road network was cut into small segments, and the network learned from real traffic how delays move from one segment to the next. They reported that it improved the accuracy of estimated arrival times by up to 50% in some cities. The method was described by Derrow-Pinion and colleagues in 2021.
 
## 1
When you ask your phone for directions, the answer appears in a blink. Yet behind it is a map with hundreds of millions of road pieces, and an astronomical number of ways to get from where you are to where you want to go. How can it be so fast?

The secret is that the hard work was done *before* you asked. Long before your request, the service studied the map: it worked out which roads are big highways that lots of routes use, and drew shortcuts between them. Your journey then becomes: get from your street up to the main roads, take the shortcuts across the country, and come down to the destination. Only a tiny part of the map needs to be examined.

A **routing engine** is the program that does this. It sits behind an **API**, a doorway through which any app can ask "how do I get from here to there?", and answers in a few thousandths of a second. Maps, ride-hailing, food delivery and logistics all depend on it.

?? Why can a routing engine answer so quickly?
- It has a very large screen.
- *Most of the work was done in advance, so each query examines only a small part of the map.
- It guesses the route.
- It asks a person.
>> Preparing the map beforehand turns a huge search into a small one.

## 2
A **routing service** is a server that holds a road network as a graph, where junctions are nodes and road pieces are edges with costs, and answers route queries over an API ([[apis]]).

**What it does.**

- **Shortest-path queries**: the best route between two points, by travel time, distance or another cost ([[path-cost]]).
- **Matrices**: travel times between many pairs of points, for planning deliveries.
- **Isochrones**: the area reachable within a given time.
- **Map matching**: snapping noisy GPS points to the road they were on.
- **Multi-stop planning**: visiting many places in a good order, with time windows and vehicle limits ([[solvers]]).

**Where you meet it.** Navigation apps, ride-hailing and delivery apps, emergency dispatch, and travel sites. AI agents increasingly call routing services as tools when planning trips and deliveries ([[tool-use]], [[mcp]]).

**What it is not.**

- It is not the same as a map-drawing service, which shows tiles.
- It is not one algorithm. It is a pipeline: a graph, speed data, preprocessing and a search method.
- It does not know the future. Live traffic and road closures are included only as far as the data feed allows.

**How to think about it.** Three ideas you already know fit together. The search method is [[astar|A\*]] or a descendant of [[uniform-cost|cheapest-first search]]. The map is a [[graph-db|graph]] stored so that following a road is quick. And simple searches are too slow for continents, so the service **preprocesses** the graph and **caches** results, trading disk and set-up time for query speed. For the hard version, where one vehicle must visit 50 stops or a fleet must serve 2,000 orders, the engine hands the problem to an [[solvers|industrial solver]], because the question is no longer "shortest path" but a difficult combinatorial puzzle.

?? What makes a delivery plan with 50 stops harder than a single route?
- The roads are different.
- *Choosing the best order of stops is a hard combinatorial problem, not just a shortest-path query.
- It needs more money.
- It cannot be done by computer.
>> Finding good orders of many stops is a routing-optimisation puzzle.

## 3
**Costs on the road, by hand.** Each road piece has a travel time, computed from its length and speed:

$$\text{time} = \frac{\text{length}}{\text{speed}}$$

Two ways from town A to town B:

| Route | Pieces | Time |
|---|---|---|
| Direct | 12 km at 40 km/h through a town | $12 / 40 \times 60 = 18$ min |
| Motorway | 2 km access road at 30 km/h, then 20 km at 100 km/h | $4 + 12 = 16$ min |

The motorway route is 22 km, nearly double the distance, but it is **2 minutes faster**. Ask for "shortest" and you get the direct road; ask for "fastest" and you get the motorway. Cost choice is a design decision. Add a turn penalty of half a minute for each junction turn, a toll, or a preference for avoiding ferries, and the answer shifts again.

**Preprocessing by hand: a shortcut.** Suppose junction B joins A and C, and the only road from A to C goes through B: A to B takes 3 minutes, B to C takes 4. If we **contract** B (remove it from the graph), we must add a shortcut A to C of 7 minutes so that no route is lost. On a real map, contracting the least important junctions first (lanes in villages), then the more important ones, leaves a graph where highways dominate. A query goes "up" the hierarchy from the start, "down" to the goal, and meets in the middle, looking at only a few hundred nodes out of millions.

**A heuristic for A\*.** The straight-line distance divided by the fastest speed on the network is a lower bound on the time. For two points 20 km apart, with a top speed of 130 km/h, the bound is $20 / 130 \times 60 \approx 9.2$ minutes: the real route will take at least that. This is an admissible heuristic ([[astar]]).

**Check.** If a route has 3 pieces of 6, 10 and 8 minutes, the total is 24 minutes. The engine just adds, but does it for a vast number of candidates.

?? Why must a shortcut be added when a junction is contracted?
- To make the map prettier.
- *So that the shortest paths that went through that junction are still available.
- To make roads longer.
- To remove one-way streets.
>> The shortcut keeps the graph's shortest-path distances unchanged.

## 4
**Calling a routing service.** The open-source OSRM engine uses a URL of this form (longitude first, then latitude):

```python
import requests

url = "https://router.project-osrm.org/route/v1/driving/-0.1278,51.5074;-1.2577,51.7520"
reply = requests.get(url, params={"overview": "false"}, timeout=10).json()
route = reply["routes"][0]
print(route["duration"] / 60, "minutes;", route["distance"] / 1000, "km")
```

(The public demo server is for light testing only. For real use, run your own engine or use a commercial service.)

**The engines.**

| Engine | Approach | Notes |
|---|---|---|
| OSRM | Contraction hierarchies or multi-level partitioning | Very fast; open source; uses OpenStreetMap |
| Valhalla | A\*-based search over tiles | Flexible costs, many travel modes |
| GraphHopper | Contraction hierarchies or landmark-based A\* | Open core; many options |
| OR-Tools routing, VROOM | Multi-stop, many vehicles, time windows | Solve vehicle routing |
| Commercial APIs (Google, Mapbox, HERE) | Same ideas, with live traffic | Priced per request |

**The trade-off with traffic.** Contraction hierarchies are built for fixed costs. If costs change with traffic, the preprocessing must be updated or designed to take new weights quickly (customisable route planning, which separates the map's shape from its costs). Time-dependent routing uses a travel time that depends on when you enter each road.

**Operational concerns.**

- **Latency and throughput**: milliseconds per query, thousands per second; keep the graph in memory ([[latency]], [[throughput]]).
- **Data**: maps come from OpenStreetMap or vendors; errors in one-way flags or speed limits give wrong routes. Update regularly.
- **Matrices** of 1,000 by 1,000 points mean a million queries; use the engine's batch method, not a million calls.
- **Caching** common requests ([[caching]]).
- **Failure modes**: unroutable points (a destination in a park), snapping to the wrong road, oversize vehicles routed under low bridges.

**Debugging.** Return the full list of steps and compare with a trusted service; check the speed profile and turn restrictions on the odd stretch.

?? Why do contraction hierarchies need extra work when traffic changes costs?
- They ignore traffic by design and cannot be changed.
- *The shortcuts were computed for fixed costs, so new costs require updating the shortcuts or a design that allows quick re-weighting.
- Traffic removes roads.
- Contraction hierarchies only work at night.
>> Preprocessing ties the answer to the costs it was built with.

## 5
**Algorithms.** Dantzig and Ramser (1959) introduced the vehicle routing problem, which asks for the best routes for a fleet. Hart, Nilsson and Raphael (1968) gave A\*. For roads, Goldberg and Harrelson (2005) added landmarks, and Geisberger and colleagues (2008) contraction hierarchies, which brought continent-scale queries to well under a few milliseconds. Bast and colleagues (2016) survey the whole family.

**Learning to estimate travel time.** Derrow-Pinion and colleagues (2021) used graph neural networks to predict arrival times in Google Maps, as in the example above ([[gnn]]). The routing step is still classical; the learned part improves the costs the classical search uses. That division, learning supplies better numbers and search supplies guarantees, is typical.

**Learning to solve routing problems.** Kool, van Hoof and Welling (2019) trained an attention-based model to construct tours for the travelling salesman and related problems, and it found good solutions quickly on small and medium instances. Such neural methods are attractive for speed and for adapting to a specific company's pattern of orders, but on large real instances well-tuned classical solvers remain hard to beat, and guarantees of quality are weak ([[solvers]], [[transformer]]).

**Agents and trip planning.** Language-model agents can call routing services as tools. Xie and colleagues (2024) built TravelPlanner, a benchmark that asks agents to build multi-day trip plans under constraints such as budget, and found that even strong models at that time succeeded on only a very small fraction of tasks. The usual lesson: the model understands the request, the routing and optimisation tools do the exact work, and the system must check that the final plan meets every constraint ([[planning]], [[agent-loop]]).

**Open questions.**

- How to combine live, uncertain traffic prediction with fast, exact routing, including routes that are good on average and reliable when things go wrong.
- How to plan for fleets of electric vehicles, with charging and battery limits.
- How to let agents make multi-stop plans that are verifiably correct, while understanding natural-language preferences.

?? What division of labour does the Google Maps example illustrate?
- Search is replaced by a neural network.
- *A learned model improves the travel-time estimates, and classical search uses them to pick routes.
- Humans draw all routes.
- Nothing is learned at all.
>> Learning supplies better costs; search supplies the guaranteed route.

@@ verification
say: Formal verification proves, by mathematics, that a system can never reach certain bad states, which testing alone cannot show because testing only samples some of the cases.
mixup: A verified system is not a perfect system. A proof shows that the code matches a written specification under stated assumptions. If the specification is wrong or incomplete, or the assumptions fail (the hardware misbehaves), the proof says nothing about the real world. Verification moves the question to "did we specify the right thing?".
real: In 1994 a mathematician, Thomas Nicely, found that the Pentium processor from Intel gave slightly wrong answers to some division problems. The flaw came from a few missing entries in a lookup table inside the chip. After first downplaying it, Intel offered to replace the chips, at a cost it reported as 475 million dollars. The episode led the chip industry to invest heavily in formal verification of arithmetic circuits.
 
## 1
Think of a bridge. One way to check a bridge is safe is to drive a thousand lorries over it and see that it does not fall. That tells you something. But it does not tell you it will survive the one-in-a-million wind combined with a heavy load. A better way is to *calculate*: from the strength of each beam and the loads, prove that the bridge cannot fail within the stated conditions.

Software is usually checked the first way. Programmers write tests, run them, and hope the cases they tried are the ones that matter. But a program can have more possible inputs than there are stars. A test can show that a bug exists; it can never show that there are none.

**Formal verification** is the second way. It uses logic to prove that a program or chip behaves correctly *for every possible input*, in the same way a mathematician proves a theorem. It is used where a single failure is unaffordable: aircraft controls, chips, payment systems and cryptography.

?? What can formal verification do that testing cannot?
- Run faster.
- *Show that something holds for every possible input, not just the ones tried.
- Find typing errors only.
- Remove the need for requirements.
>> A proof covers all cases; a test covers only those that were run.

## 2
**Formal verification** is the use of mathematical proof to show that a system meets a **specification**: a precise statement of what it must (or must not) do. For software and hardware, the main styles are:

- **Model checking**: automatically explore every reachable state of a system model and check a property such as "the doors never open while the train moves". If it fails, the tool gives a **counterexample**, a step-by-step trace of the failure.
- **Theorem proving**: build a proof, with a proof assistant, that code satisfies its specification, for systems too big for exhaustive exploration ([[theorem-proving]]).
- **Solver-based checking**: turn the question into a logic formula and ask a solver for a case that breaks it ([[sat]]). If none exists, the property holds.
- **Types and static analysis**: lightweight proofs built into the compiler ([[static-types]]).

**Where you meet it.** Chip makers (processors, floating-point units), aircraft and rail control software, operating-system kernels, cryptographic code, cloud infrastructure protocols, and smart contracts.

**What it is not.**

- Not testing. Testing samples; verification covers all.
- Not a guarantee that a product is safe. It proves what you specified, under assumptions.
- Not cheap. It takes skilled people and time, so it is used selectively for the most critical parts.

**How to think about it.** There are two questions, and verification answers only the first. *Verification*: does the system match its specification? *Validation*: is the specification the right one? A proof that the cruise control keeps the speed within 2 km/h of the target is worthless if the real need was to brake for obstacles. The second concern also explains why verification is a natural partner for AI-written code: when a model writes code, a machine-checkable proof, or a formally checked property, gives a kind of assurance that does not depend on trusting the writer. And the engines behind it are the ones from this course: [[sat|SAT solvers]] and [[theorem-proving|automated proving]].

?? What is the difference between verification and validation?
- There is none.
- *Verification checks that the system meets its specification; validation asks whether the specification is the right one.
- Verification is for software and validation for hardware.
- Validation is mathematical and verification is not.
>> You can build the thing right and still build the wrong thing.

## 3
**Proving a property by induction.** A counter starts at 0. Each step either adds 1, or subtracts 1 only if the counter is above 0. Claim: **the counter is never negative.**

Testing could try a few million random sequences. A proof needs only three small steps. Call the claim the **invariant**: "$x \ge 0$".

1. **Start**: $x = 0$, and $0 \ge 0$. ✓
2. **Step "add 1"**: if $x \ge 0$ before, then $x + 1 \ge 1 \ge 0$. ✓
3. **Step "subtract 1, only if $x > 0$"**: if $x > 0$ before, then $x - 1 \ge 0$. ✓

If the invariant holds at the start and each step preserves it, it holds forever, however long the program runs. Remove the guard "only if $x > 0$" and step 3 fails: from $x = 0$ you reach $-1$. The attempted proof points at the bug.

**How many cases are there?** A function of one 32-bit number has $2^{32} \approx 4.3 \times 10^{9}$ inputs; one with two such numbers has $2^{64} \approx 1.8 \times 10^{19}$. Even at a billion tests a second, trying them all would take about 585 years. A proof, or a solver, covers all of them at once.

**A famous bug that tests missed.** Binary search finds a value in a sorted list by repeatedly looking at the middle: `mid = (low + high) / 2`. Jon Bentley showed in 1986 that his version was correct, and the method was copied for years. In 2006 Joshua Bloch pointed out that when `low` and `high` are both large (for example 1.5 billion and 2 billion) their sum, 3.5 billion, passes the largest 32-bit whole number, about 2.147 billion. The sum overflows into a negative number and the program crashes. The proof was right for ideal numbers and wrong for computer numbers: **assumptions matter.** The fix: `mid = low + (high - low) / 2`.

?? In the counter proof, what goes wrong if the guard "only if x > 0" is removed?
- Nothing.
- *From x = 0 the subtraction step reaches -1, so the invariant is not preserved.
- The counter becomes too large.
- The proof becomes shorter.
>> Each step must preserve the invariant, and the unguarded subtraction does not.

## 4
**Letting a solver find the bug.** With the Z3 solver, we ask: is there a pair of inputs that breaks the binary-search claim, using real 32-bit arithmetic?

```python
from z3 import BitVecs, Solver, Not, Or

lo, hi = BitVecs("lo hi", 32)            # 32-bit signed integers; sums can overflow
s = Solver()
s.add(lo >= 0, hi >= lo)                 # the precondition
s.add(Not((lo + hi) / 2 >= lo))          # try to violate: mid >= lo
print(s.check(), s.model())              # sat, with an example of lo and hi

fixed = lo + (hi - lo) / 2
s2 = Solver()
s2.add(lo >= 0, hi >= lo, Or(fixed < lo, fixed > hi))
print(s2.check())                        # unsat: no counterexample exists, so the fix is proved
```

If the first check says `sat`, the model is a **counterexample**. If the second says `unsat`, no violation exists for *any* inputs satisfying the precondition: that is a proof.

**The toolbox.**

| Tool | Style | Notes |
|---|---|---|
| SPIN, TLA+ (TLC), NuSMV | Model checking | Protocols, concurrent systems; TLA+ is used at AWS |
| CBMC and bounded model checking | Unroll loops to a depth, check with SAT | Finds bugs in C programs; proves only up to the bound |
| Z3, cvc5 | SMT solvers | Power many other verifiers |
| Dafny, Verus, Frama-C | Code with specifications, proved by solvers | Verified programs |
| Coq, Isabelle, Lean | Interactive proof | seL4 kernel, CompCert compiler |
| Equivalence checkers in chip design | Prove two circuits match | Standard in the chip industry |

**Specifications are written as** pre-conditions (what must hold on entry), post-conditions (what holds on exit), and invariants (what holds at every step). Temporal logic expresses rules over time: "every request is eventually answered".

**Practical issues.**

- **State explosion**: the number of states grows exponentially with the number of components. Remedies are abstraction, symmetry reduction and compositional reasoning ([[search-limits]]).
- **Loops** need invariants, which a person often has to supply.
- **Trusted base**: you rely on the solver, the proof checker, and the model of the hardware. Use independent proof checking where possible.
- **Debugging a failed proof**: read the counterexample; either the code or the specification is wrong.

?? What does an "unsat" answer from the solver mean in the second check?
- The solver crashed.
- *No inputs meeting the precondition can break the property, so the property is proved.
- The solver found a bug.
- The property is false.
>> Unsatisfiable means the negation of the property has no solution at all.

## 5
**What has been verified.** The seL4 microkernel (Klein and colleagues, 2009) was proved to match its specification, a machine-checked proof for roughly 8,700 lines of C. CompCert (Leroy, 2009) is a C compiler proved to preserve the meaning of programs; in a study by Yang and colleagues (2011), the random-program tester Csmith found hundreds of bugs in the mainstream compilers GCC and LLVM but none in CompCert's verified core. Newcombe and colleagues (2015) described how Amazon Web Services uses TLA+ and other formal methods to find design bugs in distributed systems that testing missed. Chip makers have used formal tools on arithmetic circuits since the Pentium division flaw.

**Verifying neural networks.** Katz and colleagues (2017) introduced Reluplex, an extension of the simplex method that lets a solver prove properties of small networks, and applied it to a collision-avoidance network for aircraft. Verifying large networks remains out of reach for most properties, and most practical work targets smaller models or specific properties such as resistance to small input changes ([[adversarial-examples]], [[interpretability]]).

**AI-written code and AI-written proofs.** As models write more code, interest has grown in checking it by proof. First and colleagues (2023) built Baldur, which used a language model to generate whole proofs for Isabelle that the proof assistant then checked, and which proved a notable share of the theorems it was given. Sun and colleagues (2023) proposed Clover, which checks that a model's code, its comments and its formal specification agree with each other. The attraction of these systems is that the model does not have to be trusted, since the checker does the judging ([[coding-agents]], [[ai-coding]]).

**Limits.** Rice's theorem and Gödel-style results mean no tool can decide every interesting property of every program. In practice the limit is more mundane: writing correct specifications is hard, and people often prove something slightly different from what they meant.

**Open questions.**

- How to make writing specifications and proofs cheap enough for ordinary software.
- How to specify what we want from AI systems in a form that can be checked at all, when the desired behaviour is fuzzy.
- How far AI-generated proofs can scale, and how to be sure the formal statement matches the informal intent.

?? What is the attraction of having a language model write proofs that a proof assistant checks?
- The model never makes mistakes.
- *The checker, not the model, decides what is accepted, so the model does not have to be trusted.
- Proofs become shorter.
- It removes the need for a specification.
>> Trust sits in the small, simple checker, whichever system proposed the proof.
