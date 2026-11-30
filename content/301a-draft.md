@@ search
say: Search solves a problem by treating every possible situation as a place to visit, and exploring those places in an order that reaches a goal without missing anything.
mixup: Search here has nothing to do with typing a query into a web search engine. It means a program exploring possible moves or states, one after another, until it finds one that solves the problem.
real: In 1956 Allen Newell, Cliff Shaw and Herbert Simon ran the Logic Theorist, often called the first AI program. It proved most of the first 52 theorems in Whitehead and Russell's Principia Mathematica by searching through possible chains of logical steps, and for one theorem it found a proof shorter than the book's own. They framed proving a theorem as a search through a tree of possibilities, an idea that shaped AI for decades.

## 1
You have lost your keys somewhere in your house. You don't wander at random. You check the hall table, then the kitchen, then the bedroom, and you tick each place off so you never check it twice.

That is **search**. There is a set of places you could be looking (here, rooms), a way to move from one place to the next, and a way to tell when you have won (the keys are in your hand). A good searcher does two things: it never forgets where it has already been, and it has a clear order for what to try next.

Computers search all the time. A satnav searches for a route through a road map. A chess program searches through possible moves. A puzzle app searches for the order of moves that solves a sliding puzzle. In each case the computer does not "know" the answer. It tries possibilities in a sensible order until one works.

?? Why does a good search keep a list of places it has already visited?
- To make the answer look longer.
- *So it does not waste time checking the same place again, or go round in circles.
- Because computers forget what they did a moment ago.
- Because the keys are always in the first place.
>> Remembering visited places stops repeated work and endless loops.

## 2
**Search** is a method for solving problems by exploring a space of possible situations. To use it you need four things:

- a **start state**: where you begin,
- **actions**: the moves you can make from any state ([[state-space]]),
- a **goal test**: a yes-or-no check for "are we done?",
- a **cost** for each action, if some moves are more expensive than others ([[path-cost]]).

The program keeps a **frontier**: the states it has found but not yet explored. At each step it picks one state from the frontier, checks it against the goal test, and if it is not the goal, adds its neighbours to the frontier. The only real design choice is which state to pick next. That choice defines the strategy ([[bfs-dfs]], [[astar]]).

**Why it matters.** Many problems that look different are the same underneath: finding a route, solving a puzzle, scheduling lessons, planning a robot's moves, playing a game ([[game-search]], [[classical-planning]], [[csp]]). Once you can describe a problem as states and actions, search solves it.

**What it is not.** It is not web search, and it is not looking something up in a database. And it is not magic: the number of possible states often grows explosively, so the cleverness lies in not visiting most of them.

**How to think about it.** An expert sees search as three separate questions. What counts as a state? In what order do I explore? How do I avoid exploring everything? The first question is about modelling ([[state-space]]). The second is about the data structure that holds the frontier, a queue, a stack or a priority queue ([[data-structures]]). The third is about guidance ([[heuristics]]). Every search method you will meet is an answer to those questions, written as an [[algorithm]].

?? What does the frontier hold?
- The states already explored.
- *The states found so far but not yet explored.
- The final answer.
- The rules of the problem.
>> The frontier is the to-do list of the search; the strategy decides which item comes off it next.

## 3
**Worked example.** A small map with start S and goal G. Roads: S to A, S to B, A to C, B to C, B to D, C to G, D to G.

**Breadth-first search** uses a queue (first in, first out). Every state is explored in order of how many steps it is from S.

| Step | Take from frontier | Frontier afterwards |
|---|---|---|
| 1 | S | A, B |
| 2 | A | B, C |
| 3 | B | C, D (C is already there) |
| 4 | C | D, G |
| 5 | D | G (G is already there) |
| 6 | G | goal found |

Following the "came from" notes back from G gives the path S, A, C, G: three steps. Breadth-first search always finds a path with the fewest steps, because it finishes every one-step path before any two-step path.

**Depth-first search** uses a stack (last in, first out). Push A and B, so B comes off first. Take S, then B (push C, D), then D (push G), then G. It explored only S, B, D before reaching the goal, against five for breadth-first, and found the path S, B, D, G. Here that path happens to be the same length, but nothing guarantees it. Depth-first uses little memory and may stumble on a goal quickly, or wander down a very long path first.

**Why search is hard.** If each state has $b$ moves (the branching factor) and the goal is $d$ steps away, there are about $b^d$ states to consider. With $b = 10$ and $d = 6$ that is a million. With $d = 12$ it is a million million, and at about 100 bytes each, storing them would take around 100 terabytes.

?? In the example, depth-first search explored fewer states than breadth-first. Which search is certain to find a path with the fewest steps when every move costs the same?
- Depth-first search.
- *Breadth-first search.
- Whichever one is faster.
- Neither can be sure.
>> Breadth-first search finishes all paths of one length before trying any longer ones.

## 4
```python
from collections import deque

def search(start, goal, neighbours, fifo=True):
    frontier = deque([start])
    parent = {start: None}                  # also acts as the visited set
    while frontier:
        s = frontier.popleft() if fifo else frontier.pop()
        if s == goal:
            path = []
            while s is not None:
                path.append(s); s = parent[s]
            return path[::-1]
        for n in neighbours(s):
            if n not in parent:             # never queue a state twice
                parent[n] = s
                frontier.append(n)
    return None                             # frontier empty: no solution
```

Swap the queue for a stack and the same code does depth-first search. Swap it for a priority queue (Python's `heapq`) ordered by path cost and it becomes uniform-cost search; order it by cost plus a guess of the cost still to come and it becomes A* ([[heuristics]]).

| Strategy | Frontier | Finds shortest path? | Memory |
|---|---|---|---|
| Breadth-first | queue | yes, if every step costs the same | very large, about $b^d$ |
| Depth-first | stack | no | small, about $b \times m$ for depth $m$ |
| Uniform-cost | priority queue by cost so far | yes, for any positive costs | large |
| Iterative deepening | repeated depth-first, with growing depth limit | yes, if every step costs the same | small |
| A* | priority queue by cost so far plus guess | yes, if the guess never overestimates | large |

**Practical points.**

- **State representation decides everything.** Use something hashable and compact, such as a tuple, so that "have I seen this?" is a fast lookup.
- **Detect duplicates.** Without a visited set, a graph with loops can make depth-first search run forever.
- **Memory usually runs out before time does.** That is why iterative deepening, which repeats work to save memory, is popular.
- **Debugging.** Print the number of states expanded, the frontier size and the depth reached. If expanded states explode, your state space is too detailed or your guidance too weak.

?? Why does iterative deepening exist, when it repeats work?
- It is the fastest method on every problem.
- *It keeps depth-first's small memory while still finding the shallowest solution.
- It avoids needing a goal test.
- It works without a start state.
>> The repeated work is small compared with the last level, and the memory saving is large.

## 5
**Origins.** Newell and Simon's General Problem Solver (1959) made search the standard picture of problem solving, and for decades AI textbooks treated much of intelligence as search. The big gains came from guidance: heuristics ([[heuristics]]), and in games the combination of search with learning.

**Search plus learning.** AlphaGo (Silver and colleagues, 2016) paired Monte Carlo tree search with neural networks that suggested promising moves and judged positions, which beat a top human Go player ([[mcts]], [[game-search]]). The networks did the guiding, the search did the checking.

**Search inside language models.** Plain language models write one answer in one pass. Yao and colleagues (2023) proposed Tree of Thoughts: the model proposes several possible next steps in its reasoning, rates them, and a search algorithm explores and backtracks. On the Game of 24, a number puzzle, they reported that GPT-4 with ordinary chain-of-thought prompting solved 4% of problems, against 74% with tree search ([[chain-of-thought]]). Brown and colleagues (2024) showed in "Large Language Monkeys" that simply sampling many answers and keeping one that a checker accepts raised the share of problems solved, steadily, as the number of samples grew. Lightman and colleagues (2023) trained a model to judge each reasoning step, so search can discard bad branches early. This is the heart of [[test-time-compute]] and [[reasoning]].

**What is still unknown.**

- Search needs a way to judge progress. Where a problem has a clear checker, as in maths proofs or code, it works well. Where it does not, models must judge their own steps, and they are often wrong.
- Nobody has a settled rule for how much computing to spend searching versus training a better model.
- How to search not over fixed moves but over actions an [[agent]] invents for itself is open.

?? What did Tree of Thoughts add to language models?
- It made them smaller.
- *It let them propose several next steps, rate them, and search through them rather than commit to one line of reasoning.
- It removed the need for training.
- It let them search the web.
>> Exploring and backtracking over reasoning steps is search applied to a model's own thinking.

@@ heuristics
say: A heuristic is a cheap guess of how far a state is from the goal, and using it to choose what to explore next lets search head the right way first.
mixup: A heuristic is not a random guess, and it does not make the answer less correct. In A\*, a heuristic that never overestimates still gives the best possible path, only faster. What goes wrong is a heuristic that overestimates: then you can get a good path, but not always the best.
real: In 1968 Peter Hart, Nils Nilsson and Bertram Raphael at the Stanford Research Institute described A\* in a paper on finding minimum-cost paths. They were working on Shakey, one of the first mobile robots that could plan its own actions, and needed a faster way for it to find routes between rooms. A\* is still taught and used, and it sits inside many route planners and game engines.

## 1
You are in a big, unfamiliar shopping centre and you want the food court. You can't see it, but you know it is roughly to the east. So you walk east, rather than checking every shop in order. If you hit a dead end, you try another way, but your first instinct was a good one.

That "roughly to the east" is a **heuristic**: a quick, imperfect hint about which way the goal lies. It doesn't tell you the route. It tells you which options look most promising, so you try those first.

A search without hints checks everything near the start before going further, like a swimmer exploring in every direction. A search with a good hint stretches towards the goal. Same answer, far less wandering.

?? What does a heuristic give a search?
- The exact route to the goal.
- *A guess of which options look closest to the goal, so they are tried first.
- A guarantee that there is no goal.
- A way to avoid remembering visited places.
>> It is guidance, not the answer: it changes the order of exploring.

## 2
A **heuristic** $h(s)$ is an estimate of the cost from state $s$ to the nearest goal. It must be cheap to compute, otherwise the saving is lost.

**A\*** ([[astar]]) explores states in order of

$$f(s) = g(s) + h(s)$$

where $g(s)$ is the cost already paid to reach $s$ and $h(s)$ is the guess of the cost still to come. It is a [[search]] that always expands the state with the smallest $f$.

Two properties matter:

- **Admissible**: $h$ never overestimates the true remaining cost. Then A\* is guaranteed to return a cheapest path.
- **Consistent**: $h$ also obeys the triangle rule, that it never drops by more than the cost of one step. Consistent heuristics are admissible, and they let A\* skip any state it has already settled.

**Where you meet it.** A navigation app uses straight-line distance: no road is shorter than the straight line, so it is admissible. Games use the same idea to move characters round walls.

**How to think about it.** A heuristic is a relaxed version of the problem. Straight-line distance is "what if there were no roads and I could fly?". Experts design heuristics by asking which rules they can drop to make the problem easy, solving that easy problem, and using its answer as the guess. The easier problem can never cost more than the real one, so the guess is admissible. This links to [[search]] (heuristics guide it), [[state-space]] (the guess is a function over states) and, later, learned guesses (see depth 5).

?? Why is straight-line distance an admissible heuristic for road travel?
- Because roads are always straight.
- *No real road route can be shorter than the straight line, so it never overestimates.
- Because it is easy to draw.
- Because it ignores the goal.
>> Admissible means never above the true remaining cost, and a straight line is the shortest possible path.

## 3
**A\* by hand.** A small road network. Roads (with costs): S to A 2, S to B 3, A to G 9, B to C 2, C to G 3. Guesses of the remaining cost: $h(S) = 6$, $h(A) = 7$, $h(B) = 5$, $h(C) = 3$, $h(G) = 0$. Check admissible: the true cost from A is 9 (at least 7), from B is 5 (at least 5), from C is 3 (at least 3), from S is 8 (at least 6).

| Step | Expand | $g$ | $f = g + h$ | New frontier items |
|---|---|---|---|---|
| 1 | S | 0 | 6 | A (2 + 7 = 9), B (3 + 5 = 8) |
| 2 | B (lowest $f$) | 3 | 8 | C (5 + 3 = 8) |
| 3 | C | 5 | 8 | G (8 + 0 = 8) |
| 4 | G | 8 | 8 | goal reached |

The path is S, B, C, G with cost 8. Notice that A was never expanded. Uniform-cost search, with no guess, would have expanded A early (its cost so far is 2, lower than B's 3).

**A real puzzle.** In the 8-puzzle, tiles slide in a 3 by 3 grid. A classic heuristic is the sum of Manhattan distances: for each tile, count the rows and columns it is from its goal square, and add up. Take

```
1 2 3        goal:   1 2 3
4 _ 6                4 5 6
7 5 8                7 8 _
```

Tile 5 is one square from home, and tile 8 is one square from home: $h = 2$. The solution is two slides (5 up, then 8 left), so this guess is exactly right.

**Ignoring the blank** matters: if you counted it, you might overestimate, and the heuristic would stop being admissible.

?? In the road example, why was state A never expanded?
- It was not connected to anything.
- *Its $f$ value of 9 was always higher than the frontier items on the way to the goal.
- A is not a real state.
- The search forgot it.
>> A\* only expands states whose $f$ is at the front of the frontier, and the goal was reached at $f = 8$ first.

## 4
```python
import heapq

def astar(start, goal, neighbours, h):
    frontier = [(h(start), 0, start)]           # (f, g, state)
    best_g, parent = {start: 0}, {start: None}
    while frontier:
        f, g, s = heapq.heappop(frontier)
        if g > best_g[s]:                       # stale entry, skip
            continue
        if s == goal:
            path = []
            while s is not None:
                path.append(s); s = parent[s]
            return path[::-1], g
        for n, cost in neighbours(s):
            g2 = g + cost
            if g2 < best_g.get(n, float("inf")):
                best_g[n], parent[n] = g2, s
                heapq.heappush(frontier, (g2 + h(n), g2, n))
    return None, float("inf")
```

**Choosing a heuristic.**

| Heuristic | How it is made | Use |
|---|---|---|
| Straight-line distance | drop the road network | maps, game grids |
| Manhattan distance | drop obstacles, allow only grid moves | grid worlds, sliding puzzles |
| Pattern database | solve a simplified version of the puzzle exactly, store the answers | sliding puzzles, Rubik's cube |
| Landmark (ALT) | precompute distances to a few landmark places; use the triangle rule | large road networks |
| Learned | train a network to predict cost-to-go | planning, puzzles |

**Trade-offs.**

- **Stronger heuristics expand fewer states** but cost more to compute. The best is the one with the lowest total time.
- **Weighted A\*** uses $f = g + w \cdot h$ with $w > 1$. It is faster and its path costs at most $w$ times the best, which suits real-time games.
- **Memory is the real limit.** IDA* repeats depth-limited searches using the $f$ value as the limit, so it needs very little memory.
- **Debugging.** If A\* returns a path that is not the cheapest, your heuristic overestimates somewhere. Test it on small cases against plain uniform-cost search.

?? What happens in weighted A\* if you multiply $h$ by 2?
- It stops finding any path.
- *It usually runs faster, but the path may cost up to twice the best.
- It always finds a cheaper path.
- Nothing changes.
>> A stronger pull towards the goal explores less but gives up the guarantee of the best path.

## 5
**Origins.** Hart, Nilsson and Raphael (1968) proved A\* is optimal with an admissible heuristic. Judea Pearl's book *Heuristics* (1984) studied where heuristics come from and how to make them. Culberson and Schaeffer (1998) introduced pattern databases, and Korf (1997) used them to solve random Rubik's cube positions optimally, which had been out of reach.

**Learned heuristics.** Agostinelli and colleagues (2019) trained a deep network to estimate the distance to the solved cube, then used it inside A\* in a system called DeepCubeA. It solved every cube it was tested on, often by a shortest path. Lehnert and colleagues (2024) trained a transformer on the traces of A\* runs, so that it learned to plan; their Searchformer solved maze and Sokoban puzzles with fewer search steps than A\*. In AlphaZero-style game programs the value network is a learned heuristic, and a language model that rates its own partial solutions in [[search|tree-style reasoning]] plays the same role.

**The central tension.** A learned guess is often more informative than a hand-made one, but it may overestimate, and then A\*'s guarantee of the best path no longer holds.

**What is still unknown.**

- How to learn heuristics that come with admissibility guarantees, or to say how far from optimal they can be.
- How to make heuristics that carry over between different problems, without relearning each time.
- How to build good guides when the "goal" is a fuzzy human request rather than a precise state ([[planning]], [[agent]]).

?? What does a learned heuristic risk compared with a hand-made admissible one?
- It cannot be computed.
- *It may overestimate, so A\* can lose its guarantee of finding the cheapest path.
- It makes search slower in every case.
- It cannot be used with any goal test.
>> Admissibility is a promise that a trained network cannot easily make.

@@ csp
say: A constraint satisfaction problem lists variables, the values each may take and the rules between them, and a solver searches for an assignment that breaks no rule, pruning impossible values as it goes.
mixup: A constraint problem is not solved by trying every combination. A good solver reasons about the rules to cross values off before and during search, so most of the possibilities are never tried.
real: In the early 1970s David Waltz, working at MIT, wrote a programme that read line drawings of blocks and decided which lines were convex, concave, occluding or shadow edges. Each junction had only a few legal labellings, and neighbouring junctions had to agree. By repeatedly crossing out labellings that could not fit with their neighbours, his method reduced a huge number of possibilities to one or a few. It is a founding example of constraint propagation.

## 1
Imagine planning a school day. Maths can't be at the same time as science, because they share a teacher. Games has to be in the afternoon. Art needs the one art room. You are not searching for the best timetable, just any timetable where **every rule holds at once**.

You'd solve it like this: place a lesson, then notice what that forbids. "Maths is at nine, so science can't be at nine." Each placement removes options from the other lessons. If a lesson has no options left, you undo your last choice and try another.

That is a **constraint satisfaction problem**: a set of things to decide, the choices each one has, and rules that limit which choices can go together.

?? What makes a constraint problem different from asking for the best timetable?
- It has no rules.
- *You only need an answer where every rule holds, and the rules do the work of ruling things out.
- It cannot be solved by a computer.
- It always has exactly one answer.
>> The task is to satisfy all the rules, and each rule helps prune the choices.

## 2
A **constraint satisfaction problem** (CSP) has three parts:

- **variables**: the things to decide, such as the time slot of each exam,
- **domains**: the values each variable may take, such as nine slots,
- **constraints**: rules over combinations of variables, such as "these two exams share students, so their slots must differ".

A **solution** is an assignment of a value to every variable with no rule broken. The solver explores by [[search]], assigning one variable at a time ([[backtracking]]), and between choices it uses [[propagation|constraint propagation]]: if a choice removes every value from some other variable's domain, it backs up straight away.

**Where you meet it.** Timetables, sports fixtures, factory and airline rosters, chip layout, Sudoku, and configuring a product so that all options are compatible. They are solved by CSP solvers ([[solvers]]).

**What it is not.** It is not [[search]] over a path to a goal (such as a route), and it is not optimisation, though both link to it: a CSP can add a cost to compare solutions, and then you ask for the best.

**How to think about it.** Two ideas carry the whole subject. First, the order matters: choose the most constrained variable first, because that fails fast. Second, reasoning beats guessing: deducing "this value is impossible" is cheaper than trying it and failing deep in the search. CSP is search with logic bolted on ([[logic]]). It also sits behind [[scheduling-time|scheduling]] and parts of quantum optimisation ([[qaoa]]).

?? Why does a solver choose the most constrained variable first?
- Because it is the easiest to assign.
- *It is the one most likely to fail, so problems are discovered early, before much work is wasted.
- Because the order does not matter.
- To make the answer larger.
>> Failing early prunes large parts of the search.

## 3
**Solving without guessing.** Three variables $A$, $B$, $C$, each in $\{1, 2, 3\}$. Constraints: $A < B$ and $B < C$.

Step by step, removing values that cannot be part of any solution:

1. From $A < B$: $A$ cannot be 3 (nothing bigger remains for $B$), and $B$ cannot be 1. So $A \in \{1, 2\}$, $B \in \{2, 3\}$.
2. From $B < C$: $B$ cannot be 3, and $C$ cannot be 1 or 2. So $B \in \{2\}$, $C \in \{3\}$.
3. Back to $A < B$: with $B = 2$, $A$ cannot be 2. So $A \in \{1\}$.

The answer $A = 1$, $B = 2$, $C = 3$ appeared with no search at all. This is **arc consistency**: every value in a domain has a partner in the neighbour's domain.

**Where propagation is not enough: map colouring.** Colour a map of Australia's seven regions with three colours so that neighbours differ. After setting Western Australia to red and Northern Territory to green, South Australia, which touches both, can only be blue. That forces Queensland and New South Wales (both touch South Australia) away from blue. Setting a few variables and propagating finishes the rest. Tasmania has no neighbours on the mainland, so it can take any colour.

When propagation stalls, the solver picks a value, propagates, and if a domain empties, **backtracks**: undoes the last choice and tries the next value.

**The size of the problem.** Exams with 9 slots and 20 subjects have $9^{20}$, about $1.2 \times 10^{19}$, raw assignments. Constraints and propagation cut almost all of them.

?? In the worked example, why could $C$ not be 1 or 2?
- Because the domains only allowed 3.
- *Because $B$ is at least 2 and $B < C$, so $C$ has to be bigger than $B$.
- Because $A$ was already 1.
- Because three variables cannot share values.
>> Once $B$'s smallest value is 2, only 3 is larger.

## 4
```python
from ortools.sat.python import cp_model

model = cp_model.CpModel()
a = model.NewIntVar(1, 3, "a")
b = model.NewIntVar(1, 3, "b")
c = model.NewIntVar(1, 3, "c")
model.Add(a < b)
model.Add(b < c)
model.AddAllDifferent([a, b, c])        # a global constraint

solver = cp_model.CpSolver()
if solver.Solve(model) in (cp_model.OPTIMAL, cp_model.FEASIBLE):
    print(solver.Value(a), solver.Value(b), solver.Value(c))   # 1 2 3
```

**How solvers work.**

- **Backtracking search** assigns variables one by one and undoes when a rule breaks.
- **Forward checking and arc consistency** (AC-3, Mackworth, 1977) prune domains after each assignment.
- **Variable ordering**: minimum remaining values first (the smallest domain), with the highest number of constraints as the tie-breaker. **Value ordering**: try the value that rules out the fewest options for neighbours.
- **Global constraints** such as "all different" come with stronger, faster propagation than the same rule written out pair by pair.
- **Local search** (min-conflicts) starts with a full, flawed assignment and repeatedly changes a variable to reduce the number of broken rules. It works very well on large, loosely constrained problems.
- **Modern solvers** (such as CP-SAT, from Google's OR-Tools) learn from failures: when a dead end is found, they record why and avoid it elsewhere ([[sat]]).

**Failure modes.**

- General CSP is NP-complete, so some instances are hard however good the solver ([[complexity]]).
- Weak models ("big-M" tricks, missing symmetry breaking) can make a solvable problem take hours. Add redundant constraints, and remove symmetries such as identical rooms.
- **Debugging infeasibility** is the practical pain: when the solver says "no solution", you need to find the smallest set of rules that conflict. Many tools can report one.

?? Why is a global "all different" constraint often better than many pairwise "not equal" rules?
- It uses less memory in every case.
- *The solver can reason about all the variables together and prune more than pairwise checks could.
- It is easier to read.
- Pairwise rules cannot be written.
>> A global constraint carries its own specialised, stronger propagation.

## 5
**Origins.** Waltz (1975) showed propagation could tame a huge space. Mackworth (1977) formalised arc consistency. Minton and colleagues (1992) found that min-conflicts local search solved problems such as n-queens far faster than systematic search, even with a million queens, and it was used to schedule telescope observations. Dechter's textbook *Constraint Processing* (2003) gathered the theory.

**State of the art in practice.** Constraint solvers such as CP-SAT have repeatedly done well at the annual MiniZinc Challenge, and are used for rostering, vehicle routing and manufacturing schedules. Solvers that learn clauses from conflicts, borrowed from SAT, were a major step forward.

**Pairing with language models.** Language models write fluent plans but often break hard rules, such as a clash of times. Pan and colleagues (2023) built Logic-LM, in which the model translates a reasoning problem into formal language and a solver, not the model, does the reasoning, with improvements over plain prompting on logic benchmarks. Similar designs have the model write the constraint model and the solver return a plan that is guaranteed valid, with the model explaining it ([[classical-planning]], [[verification]]).

**What is still unknown.**

- How to get a model to write a correct constraint model from a messy human description, since a missed rule silently gives an invalid timetable.
- How to explain why a problem has no solution, in words a person can act on.
- How to learn good search choices for a given family of problems, so that each new timetable is faster to solve ([[local-search]]).

?? What did Minton and colleagues find about min-conflicts local search?
- It never finds a solution.
- *It could solve large problems, such as n-queens, much faster than systematic backtracking.
- It only works for tiny problems.
- It needs the answer in advance.
>> Repairing a nearly-correct assignment can beat building one carefully from nothing.

@@ logic
say: Logic writes facts and rules as precise statements, so that a machine can follow valid steps from them and be sure of its conclusions.
mixup: Logic is not the same as common sense or "being reasonable". It only tells you what follows if your starting statements are true. A perfect argument from a false fact gives a false conclusion, with total confidence.
real: In 1854 the English mathematician George Boole published *The Laws of Thought*, showing that reasoning with "and", "or" and "not" could be written as algebra on the values 0 and 1. In 1937 Claude Shannon, then a master's student at MIT, showed that the same algebra describes electrical switching circuits. Every digital computer is built on that link between logic and wires.

## 1
Here is a puzzle. "All cats are animals. Misty is a cat." Is Misty an animal? Yes, and you didn't need to meet Misty to know. The answer follows from the two statements, by the shape of the argument alone.

**Logic** is the study of arguments like that. It gives each statement an exact meaning, and it gives rules for moving from some statements to a new one, rules that never lead from true to false. If your starting facts are right, the conclusion is certain.

For a computer this is gold. A person might hesitate: "probably, but maybe?" A logic-based program can say: it follows, or it does not. That is why logic sits in tax software, safety rules and the checking of computer chips.

?? What does a valid logical step guarantee?
- That the conclusion is always interesting.
- *That if the starting statements are true, the conclusion is true.
- That the starting statements are true.
- That a computer will agree.
>> Logic protects truth on the way from premises to conclusion; it does not check the premises.

## 2
**Logic** is a language with exact meaning, plus rules for drawing conclusions from statements in it.

A logic has three parts:

- **Syntax**: which strings of symbols count as statements.
- **Semantics**: what each statement means, that is, when it is true.
- **Inference**: rules for deriving new statements from old ones.

Two properties tell you if the rules are trustworthy. **Soundness**: they only derive statements that really follow. **Completeness**: they can derive everything that really follows.

**Kinds of logic.** [[propositional|Propositional logic]] handles whole true-or-false statements ("it is raining"). [[first-order|First-order logic]] adds objects, relations and "for all" and "there exists". Other logics add time, belief, or exceptions ([[default-reasoning]]).

**Where you meet it.** Legal and tax rules turned into code, compliance checks, access rules, chip verification, and databases ([[rule-engines]], [[facts]]).

**What it is not.** It is not probability: logic deals in true or false, and says nothing about "likely" ([[bayes-nets]] covers that). It is not common sense either, which is mostly default guesses that logic alone doesn't capture.

**How to think about it.** Logic turns "does this follow?" into a mechanical check. An expert holds three questions: what are the facts (a knowledge base, [[facts]])? what are the rules ([[rules]])? and how are conclusions drawn ([[chaining]], [[theorem-proving]])? Logic is the base of [[classical-planning]], [[knowledge-graphs]] and [[knowledge-engineering]]. Its limit, brittleness in a messy world, is why AI later added probability.

?? What does it mean for a logic's rules to be sound?
- They are fast.
- *They only derive conclusions that truly follow from the premises.
- They derive every possible conclusion.
- They need no facts.
>> Soundness is the promise of no false conclusions from true premises.

## 3
**A rule applied by hand.** The most common step is **modus ponens**: from "if P then Q" and "P", conclude Q.

- Rule: if it is raining, the ground is wet.
- Fact: it is raining.
- Conclusion: the ground is wet.

The step does not work backwards. From "the ground is wet" you cannot conclude "it is raining" (a sprinkler might be on). This mistake, affirming the consequent, is among the most common reasoning errors.

**Checking with a truth table.** "If P then Q" is false in only one case: P true and Q false.

| P | Q | If P then Q |
|---|---|---|
| true | true | true |
| true | false | **false** |
| false | true | true |
| false | false | true |

Does $(A \lor B) \land (\lnot A \lor C) \land (\lnot B \lor C)$ force $C$? Try $C$ false. The second statement then needs $A$ false, the third needs $B$ false, and the first needs $A$ or $B$ true. Contradiction. So whenever the three statements hold, $C$ must be true. Checking all $2^3 = 8$ rows would show the same.

**Chaining facts.** A small knowledge base: Fact: Misty is a cat. Rule: every cat is an animal. Rule: every animal needs food. Starting from the fact, the first rule gives "Misty is an animal"; the second gives "Misty needs food." Each step only uses a rule on facts already known.

**Why truth tables don't scale.** With $n$ statements there are $2^n$ rows. At 30 statements that is over a billion. Practical systems need smarter methods.

?? From "if it rains the ground is wet" and "the ground is wet", what can you conclude?
- It rained.
- *Nothing certain: the ground could be wet for another reason.
- It will rain tomorrow.
- The rule is false.
>> Modus ponens works forwards from the condition; reasoning backwards from the result is a mistake.

## 4
```python
from itertools import product

def entails(variables, premises, conclusion):
    """True if the conclusion holds in every model where all premises hold."""
    for values in product([False, True], repeat=len(variables)):
        model = dict(zip(variables, values))
        if all(p(model) for p in premises) and not conclusion(model):
            return False        # found a counterexample
    return True

premises = [lambda m: m["A"] or m["B"],
            lambda m: (not m["A"]) or m["C"],
            lambda m: (not m["B"]) or m["C"]]
print(entails(["A", "B", "C"], premises, lambda m: m["C"]))   # True
```

This brute-force check is the definition of entailment. It is correct, and exponential in the number of variables.

**What practitioners use instead.**

| Method | Idea | Typical use |
|---|---|---|
| SAT solvers | search with learned clauses ([[sat]]) | chip and software verification |
| Theorem provers | resolution and similar rules ([[theorem-proving]]) | mathematics, verification |
| Forward and backward chaining | apply rules to facts ([[chaining]]) | business rules, expert systems |
| SMT solvers (such as Z3) | logic plus numbers and arrays | program analysis, security |
| Datalog and Prolog | restricted logic that runs fast | databases, knowledge graphs |

**Trade-offs.** The more expressive the logic, the harder inference gets. Propositional logic is decidable but exponential in the worst case. First-order logic is only semi-decidable: if a conclusion follows, a prover can eventually find it, but if it doesn't, the prover may run forever (Church and Turing, 1936).

**Failure modes.**

- **Brittleness**: one wrong or missing rule can make everything unprovable, or, with a contradiction, provable.
- **Contradiction**: from a contradiction anything follows, so a knowledge base needs consistency checks.
- **Modelling errors** matter more than prover errors. Test rules on known cases ([[rule-testing]]).

?? Why can a contradiction in a knowledge base be dangerous in classical logic?
- It slows the computer down.
- *Anything at all can be derived from a contradiction, so the conclusions become meaningless.
- It deletes the facts.
- It only affects spelling.
>> In classical logic, a contradiction entails every statement.

## 5
**Landmarks.** Frege (1879) created the first full system of modern logic with quantifiers. Gödel (1929) proved that first-order logic is complete, and in 1931 that any system rich enough for arithmetic cannot prove all its own true statements. Church and Turing (1936) showed no program can decide, for every first-order statement, whether it follows. Early AI (McCarthy, from the late 1950s) treated logic as the way to represent knowledge. The setback was the real world: facts have exceptions and are uncertain, which led to [[default-reasoning]] and probability ([[bayes-nets]]).

**Logic and language models.** Models write plausible reasoning but make errors that logic would catch. Approaches combine them: Pan and colleagues (2023) had the model translate a problem into formal logic and let a solver reason (Logic-LM); Olausson and colleagues (2023) did similarly in LINC. In mathematics, DeepMind's AlphaProof (2024) used a model to propose steps in the Lean proof language, where every step is checked by the machine, and it was part of a system that reached silver-medal level at that year's International Mathematical Olympiad ([[verification]]). The Lean checker means a flawed argument cannot slip through.

**What is still unknown.**

- How to convert everyday language and law into formal statements without losing meaning.
- Whether models can learn to reason logically from data alone, or always need an external checker. Test results are mixed, and models often fail on small changes of wording.
- How to combine certainty from logic with the doubt of probability in one system ([[reasoning]]).

?? In 1936, what did Church and Turing show about first-order logic?
- That it is complete.
- *That no program can decide, for every statement, whether it follows from the premises.
- That it is the same as propositional logic.
- That it contains no contradictions.
>> First-order logic is only semi-decidable: proofs can be found when they exist, but non-existence cannot always be detected.

@@ bayes-nets
say: A Bayesian network draws causes and effects as arrows between variables and puts a small probability table on each one, so a machine can update its beliefs whenever it sees new evidence.
mixup: The arrows are not proof of cause in every network, and the network does not need every variable linked to every other. Missing arrows are the point: each one is a claim that two things do not directly depend on each other, and that is what keeps the numbers small.
real: Judea Pearl, a computer scientist at UCLA, developed Bayesian networks in the 1980s and set them out in his 1988 book *Probabilistic Reasoning in Intelligent Systems*. In 2012 the ACM announced that he had won its 2011 Turing Award, computing's highest honour, for his work on probabilistic and causal reasoning in AI. Networks of this kind were applied in medical diagnosis, in fault-finding and, in the 1990s, in helpers inside office software.

## 1
Think about why your lawn is wet when you walk out in the morning. It might have rained. Or the sprinkler might have run. Rain makes the lawn wet, and the sprinkler makes it wet, and both are possible.

Now suppose you see that the neighbours' lawn is wet too, but their garden has no sprinkler. That makes rain much more likely, and it makes you less sure the sprinkler was the cause of yours. You have just reasoned like a **Bayesian network**: you drew a picture of what causes what, you noticed a clue, and you updated every belief that the clue touches.

A Bayesian network writes that down for a machine. Each thing is a circle. An arrow from one circle to another means "this influences that". Each circle holds a small table of chances. The machine can then answer "given what I have seen, how likely is each of the things I haven't seen?"

?? What does an arrow in a Bayesian network mean?
- That two things are exactly the same.
- *That one thing directly influences another.
- That the first thing happens later in the day.
- That the two things are unrelated.
>> Arrows record direct influence; the absence of an arrow records that nothing direct links two things.

## 2
A **Bayesian network** is a graph ([[graphs]]) with a variable at each node, and arrows (never forming a loop) from causes to effects. Each variable has a **conditional probability table**: its chance of each value, given each combination of values of its parents.

Together, the tables define one joint probability for everything:

$$P(X_1, \dots, X_n) = \prod_i P(X_i \mid \text{parents}(X_i))$$

**Why it works.** Writing down the chance of every combination of $n$ yes-or-no variables takes $2^n - 1$ numbers, which is hopeless for large $n$. The network uses missing arrows as claims of [[independence]]: a variable only needs a table over its few parents. A network of 30 variables with at most three parents each needs about $30 \times 8 = 240$ numbers, not over a billion.

**What you do with it.** You enter **evidence** (things you have observed) and ask for the updated probability of something you care about. This is [[bayes|Bayes' theorem]] applied across many variables at once, called **inference** ([[exact-inference]], [[approx-inference]]).

**Where you meet it.** Medical decision tools, fault diagnosis in machines, risk models in banks and insurance, and spam filters in their simple form ([[naive-bayes]]).

**What it is not.** It is not a neural network that learns by itself from raw pictures, and it is not guaranteed to show true cause unless built that way ([[causality]]).

**How to think about it.** A Bayesian network is a map of what depends on what. Experts draw the arrows first, as a model of the world, and then the numbers. It is the base of [[time-models]] (a network repeated for each moment), [[hmm]], [[decision-networks]] (add choices and values), and [[causality]] (arrows read as cause).

?? Why does a Bayesian network need far fewer numbers than a table of every combination?
- It ignores most of the variables.
- *Each variable only needs a table over its direct parents, because missing arrows say other things do not matter.
- It rounds all probabilities to 0 or 1.
- It stores the numbers in a different base.
>> Independence assumptions let one huge table break into many small ones.

## 3
**The wet-grass network.** Three variables: Rain (R), Sprinkler (S), Wet grass (W). Arrows: R to S, R to W, S to W. The sprinkler is less likely to be on when it rains.

- $P(R) = 0.2$
- $P(S \mid R) = 0.01$, $P(S \mid \lnot R) = 0.4$
- $P(W \mid S, R) = 0.99$, $P(W \mid S, \lnot R) = 0.9$, $P(W \mid \lnot S, R) = 0.8$, $P(W \mid \lnot S, \lnot R) = 0$

**Question: the grass is wet. How likely is rain?** Work out the chance of each way the grass can be wet, using the product rule:

| Rain | Sprinkler | Chance of this case, with wet grass |
|---|---|---|
| yes | yes | $0.2 \times 0.01 \times 0.99 = 0.00198$ |
| yes | no | $0.2 \times 0.99 \times 0.8 = 0.1584$ |
| no | yes | $0.8 \times 0.4 \times 0.9 = 0.288$ |
| no | no | $0.8 \times 0.6 \times 0 = 0$ |

The total is $0.00198 + 0.1584 + 0.288 = 0.44838$. The rain cases add up to $0.16038$, so

$$P(R \mid W) = \frac{0.16038}{0.44838} \approx 0.36.$$

Rain rose from 0.2 to 0.36.

**Now you also learn the sprinkler was on.** Only the cases with the sprinkler on remain: $0.00198 + 0.288 = 0.28998$.

$$P(R \mid W, S) = \frac{0.00198}{0.28998} \approx 0.007.$$

Rain collapses from 0.36 to under 1%. The sprinkler **explains away** the wet grass. Two causes compete for the same effect, and confirming one makes the other less likely.

?? In the example, why does learning that the sprinkler was on make rain less likely?
- Sprinklers prevent rain.
- *The sprinkler already explains the wet grass, so rain is not needed to explain it.
- The grass is no longer wet.
- The sprinkler is always on when it rains.
>> Competing explanations for the same observation trade off: confirming one lowers the other.

## 4
```python
from itertools import product

P_R = {True: 0.2, False: 0.8}
P_S = {True: {True: 0.01, False: 0.99}, False: {True: 0.4, False: 0.6}}   # P_S[r][s]
P_W = {(True, True): 0.99, (True, False): 0.8, (False, True): 0.9, (False, False): 0.0}  # P(W | r, s)

def joint(r, s, w):
    pw = P_W[(r, s)]
    return P_R[r] * P_S[r][s] * (pw if w else 1 - pw)

def prob_rain_given(**evidence):
    num = den = 0.0
    for r, s in product([True, False], repeat=2):
        if "s" in evidence and s != evidence["s"]: continue
        p = joint(r, s, True)          # wet grass observed
        den += p
        if r: num += p
    return num / den

print(prob_rain_given())            # about 0.36
print(prob_rain_given(s=True))      # about 0.007
```

This is inference by **enumeration**: sum the joint over everything unobserved. It is exact, and exponential in the number of variables.

**Real tools and methods.**

- **Libraries**: pgmpy (Python), bnlearn (R), pyAgrum, and commercial tools such as Hugin, Netica and GeNIe.
- **Exact inference**: variable elimination and junction trees. Cost grows with the network's "treewidth". Exact inference is NP-hard in general (Cooper, 1990).
- **Approximate inference**: sampling ([[monte-carlo]], [[mcmc]]) or variational methods, when exact is too slow.
- **Learning**: with the structure known, the tables come from counts in data (or [[em]] if data is missing). Learning the structure itself is harder; methods search over graphs scored by fit, or test independence.

**Failure modes.**

- **Zero probabilities** in a table can make evidence impossible and break inference. Smooth with small pseudo-counts.
- **Wrong arrows** give confident wrong answers. Check with domain experts and with held-out data.
- **Hidden common causes** you left out make two variables look linked when no arrow joins them.
- **Elicitation**: experts give poorly calibrated numbers. Run sensitivity analysis: change a table entry and see whether the answer moves.

?? What does the cost of exact inference in a Bayesian network mostly depend on?
- The number of words in the variable names.
- *How tangled the connections are (the network's treewidth), not just how many variables there are.
- The colour of the nodes.
- Only the number of arrows into one node.
>> A long chain is cheap to solve; a dense web of connections is expensive.

## 5
**History.** Pearl (1988) introduced belief propagation, passing messages along the arrows to compute beliefs. Lauritzen and Spiegelhalter (1988) gave an exact method for general networks. Heckerman and colleagues, among others, applied networks to medicine from the early 1990s; Koller and Friedman's *Probabilistic Graphical Models* (2009) is the standard reference.

**Why they faded and why they remain.** Deep learning beat Bayesian networks on perceptual tasks such as images and speech. But networks stayed where there is little data, strong expert knowledge, a need to explain the reasoning, or a need to reason with missing inputs: medicine, safety, risk and some engineering. Probabilistic programming languages generalise them ([[prob-programs]]).

**Learning the graph.** Zheng and colleagues (2018) introduced NOTEARS, which recasts the search for the arrows as continuous optimisation that can be run with gradient methods, a key to learning causal structure at scale ([[causality]]).

**What is still unknown.**

- Whether a structure learned from observational data can be trusted as cause. In general it cannot be pinned down without extra assumptions or experiments.
- How to combine the transparency of a Bayesian network with the power of a neural network: neural nets can provide the tables, or the evidence, and the graph supplies structure that people can inspect.
- How to check whether a language model's stated reasoning follows the dependencies that a correct model of the world would have.

?? What did Zheng and colleagues (2018) change about learning the arrows of a network?
- They removed the need for any data.
- *They turned the search over graphs into a continuous optimisation problem solvable with gradient methods.
- They proved all learned structures are causal.
- They replaced probabilities with true-false logic.
>> NOTEARS expresses "no loops" as a smooth condition, so standard optimisers apply.

@@ time-models
say: To reason over time, you keep a belief about a hidden situation and update it step by step: first predict how things change, then correct the belief with each new observation.
mixup: Reasoning over time is not just looking at the latest reading. A noisy reading on its own can mislead; the belief carries what earlier readings said, and the prediction step blends it with the new reading according to how reliable each is.
real: In the 1970s two groups independently applied hidden Markov models to speech recognition: Frederick Jelinek's team at IBM, and James Baker at Carnegie Mellon, whose Dragon system led to the company Dragon Systems. Both treated the words as a hidden sequence and the sound as noisy evidence. This statistical approach displaced rule-based recognisers and stayed the standard for speech systems for decades.

## 1
A friend is in a windowless room. You can't see the weather. Each morning you see whether they arrive carrying an umbrella. One umbrella is a hint of rain. Two umbrellas in a row make you more sure. A day without one makes you doubt it.

You also know something about weather itself: rainy days tend to follow rainy days.

So each day you do two things. You **predict**: "yesterday I thought it was probably raining, and rain tends to carry on, so today it is probably raining too." Then you **update**: "I just saw an umbrella, which makes rain even more likely." You carry your belief forward and refine it each day.

That is reasoning over time: a belief about something hidden, passed from moment to moment, nudged by each new clue.

?? Why not just look at today's clue alone?
- Because yesterday never happened.
- *A single clue can mislead; your belief from earlier days adds information and steadies the guess.
- Because clues are always wrong.
- Because umbrellas never matter.
>> Combining what you expected with what you saw is more reliable than either alone.

## 2
**Reasoning over time** means tracking a hidden state $X_t$ that changes from moment to moment, using observations $E_t$ that depend on it. Two assumptions keep it manageable ([[markov]]):

- **Markov assumption**: the next state depends only on the current one, not the whole history.
- **Sensor assumption**: each observation depends only on the state at that moment.

Two tables define the model: a **transition model** $P(X_t \mid X_{t-1})$ and a **sensor model** $P(E_t \mid X_t)$. It is a [[bayes-nets|Bayesian network]] repeated at every time step.

**Four standard tasks.**

- **Filtering**: what is the state now, given everything seen so far?
- **Prediction**: what will the state be in a few steps?
- **Smoothing**: what was the state in the past, now that I have seen later evidence?
- **Most likely sequence**: what whole run of states best explains what I saw?

**Where you meet it.** Speech recognition, tracking a car or plane, forecasting, activity recognition from phone sensors, and any system following a situation that changes ([[time-series]], [[speech]]).

**What it is not.** It is not a prediction by fitting a curve alone; it is a model of hidden state with explicit uncertainty.

**How to think about it.** Every method here is one loop: predict, then correct. When states are a few categories, it is a hidden Markov model ([[hmm]]). When they are positions and speeds with smooth change, it is a Kalman filter ([[kalman]]). It rests on [[bayes-nets]] and on representing [[events-time|events and time]]. Agents that carry out long tasks need the same loop.

?? What are the two steps repeated at every time point when filtering?
- Delete and rewrite.
- *Predict from the old belief, then update with the new observation.
- Sort and count.
- Guess and ignore.
>> Prediction spreads the belief forward in time; the observation then sharpens it.

## 3
**The umbrella world by hand.** States: Rain or No rain. Transition: $P(\text{rain tomorrow} \mid \text{rain today}) = 0.7$ and $P(\text{rain tomorrow} \mid \text{no rain today}) = 0.3$. Sensor: $P(\text{umbrella} \mid \text{rain}) = 0.9$ and $P(\text{umbrella} \mid \text{no rain}) = 0.2$. Start with $P(\text{rain}) = 0.5$.

**Day 1: umbrella seen.**

- Predict: $P(\text{rain}) = 0.5$ (no earlier information).
- Weight by the sensor: rain $0.9 \times 0.5 = 0.45$, no rain $0.2 \times 0.5 = 0.10$.
- Normalise (divide by $0.55$): $P(\text{rain}) = 0.45 / 0.55 \approx 0.818$.

**Day 2: umbrella seen again.**

- Predict: $0.818 \times 0.7 + 0.182 \times 0.3 \approx 0.627$.
- Weight by the sensor: rain $0.9 \times 0.627 = 0.565$, no rain $0.2 \times 0.373 = 0.075$.
- Normalise (divide by $0.639$): $P(\text{rain}) \approx 0.883$.

Belief rises: 0.5, 0.818, 0.883. If Day 3 shows no umbrella: predict $0.883 \times 0.7 + 0.117 \times 0.3 \approx 0.653$, weight rain by $0.1$ and no rain by $0.8$, and the belief falls to about 0.19. It does not drop to zero, because one missing umbrella is weak evidence.

**The pattern.** Each step has the same shape: multiply the predicted belief by how well each state explains the observation, then rescale so the numbers sum to 1. Without the prediction step, the belief would ignore that rain tends to persist. Without the update step, it would never learn from the evidence.

?? On Day 1 the belief in rain rose from 0.5 to 0.818. What caused this?
- Time passing.
- *Rain explains an umbrella much better than no rain does (0.9 against 0.2).
- The transition model.
- A mistake in the sums.
>> The observation was four and a half times more probable under rain, which shifts the odds sharply.

## 4
```python
import numpy as np

T = np.array([
    [0.7, 0.3],      # row = from state, column = to state; order is [rain, no rain]
    [0.3, 0.7],
])
sensor = {"umbrella": np.array([0.9, 0.2]),      # P(obs | rain), P(obs | no rain)
          "none":     np.array([0.1, 0.8])}

def filter_step(belief, obs):
    predicted = T.T @ belief                 # push belief through the transition model
    updated = sensor[obs] * predicted        # weight by how well each state explains obs
    return updated / updated.sum()           # normalise

belief = np.array([0.5, 0.5])
for obs in ["umbrella", "umbrella", "none"]:
    belief = filter_step(belief, obs)
    print(belief.round(3))
```

**Choosing a method.**

| Method | State | Good for |
|---|---|---|
| Hidden Markov model | a few categories | speech, text, gene sequences ([[hmm]]) |
| Kalman filter | continuous, linear, Gaussian | tracking, navigation ([[kalman]]) |
| Extended or unscented Kalman filter | continuous, mildly nonlinear | robot localisation |
| Particle filter | anything; belief held as many samples | strongly nonlinear, multimodal ([[monte-carlo]]) |
| Dynamic Bayesian network | several variables per step | structured processes |

**Practical points.**

- **Work in log space** for long sequences: products of many small probabilities underflow to zero.
- **Smoothing** needs a backward pass as well as the forward one, so it cannot run live; filtering can.
- **Model errors**: if the real world is not Markov (long memory), the filter's belief is overconfident. Add state or use a sequence model ([[lstm]]).
- **Debugging**: simulate data from your own model and check that the filter recovers the hidden truth; then check calibration on real data.

?? Why do implementations usually work with logarithms of probabilities over long sequences?
- Logs are easier to read.
- *Multiplying many small numbers underflows to zero in floating point, while adding logs does not.
- Probabilities are not allowed in code.
- Logs make the model more accurate.
>> Sums of logs stay in a safe numeric range where long products would vanish.

## 5
**History.** Kalman (1960) solved the continuous case. Baum and colleagues (around 1970) gave the training method for hidden Markov models. Rabiner's 1989 tutorial taught a generation of engineers. Dean and Kanazawa (1989) introduced dynamic Bayesian networks. Particle filters followed in the 1990s and became a standard tool in robotics.

**What replaced them, and what stayed.** In speech, recurrent and then attention-based networks learned the mapping straight from audio, with no hand-built state model; Radford and colleagues' Whisper (2022) was trained on 680,000 hours of audio. But the predict-and-update loop remains in tracking and robots ([[robotics]]). Deep Kalman filters (Krishnan, Shalit and Sontag, 2015) learn the transition and sensor models with neural networks while keeping the filtering structure. State-space sequence models such as S4 (Gu and colleagues, 2022) and Mamba (Gu and Dao, 2023) borrow the language of hidden state and linear dynamics for long-sequence learning ([[ssm]]).

**A view of language models.** Xie and colleagues (2022) explained in-context learning as the model implicitly inferring a hidden concept, as a Bayesian would, using a mixture of hidden Markov models as a theoretical model.

**What is still unknown.**

- How agents can keep a calibrated belief about a changing world over very long tasks, rather than a fixed window of text.
- How to learn the state itself, not just the transitions, when nobody tells the model what the hidden variables are ([[world-models]]).
- How to keep trusted uncertainty estimates when the model is learned, since learned filters are often overconfident.

?? What did Kalman's 1960 work provide?
- A method for hidden Markov model training.
- *An exact solution to filtering when states are continuous and the dynamics and noise are linear and Gaussian.
- The first speech recogniser.
- A way to avoid probability.
>> Under those assumptions the belief stays Gaussian, so it can be updated in closed form.

@@ causality
say: Causality asks what would happen if you changed something, not only what tends to go together, and answering it needs a model of how the data came about or an experiment.
mixup: Correlation does not give you cause, but "no correlation without cause" is also false in the other direction: a real cause can be hidden by other forces. The tool is not "be suspicious of all data", it is to ask what else could produce this pattern and to compare like with like.
real: For years, studies that followed large groups of women, such as the Nurses' Health Study, suggested that hormone replacement therapy after menopause lowered the risk of heart disease. Then in 2002 the Women's Health Initiative, a randomised trial, stopped its oestrogen-plus-progestin arm early because the women on the treatment had a higher risk of breast cancer and of heart disease, among other harms. One explanation was that women who chose the therapy differed from those who didn't in ways that also affected health.

## 1
In a town, ice cream sales and drownings rise and fall together. Does ice cream cause drowning? Of course not. A third thing, hot weather, pushes both up: more people buy ice cream and more people swim.

That is the difference between things that **go together** and things that **cause** each other. If you banned ice cream, drownings wouldn't change. If you could make the weather cooler, both would drop.

**Causal thinking** asks: "If I change this, what happens?" It is the question behind a doctor choosing a treatment, a school changing its teaching method, and a company changing its prices. It is a harder question than "what usually goes with what?" because the data you already have may mislead.

The surest way to find a cause is an experiment: change one thing, at random, and see what follows. When you cannot, you have to think carefully about what else is going on.

?? Why does banning ice cream not reduce drowning?
- Ice cream is safe.
- *Hot weather causes both, so ice cream was only a bystander.
- Drownings are random.
- People swim less when they eat.
>> A shared cause creates a link without one thing causing the other.

## 2
**Causality** is about the effect of interventions. The key distinction ([[pattern]], [[correlation]]):

- **Seeing**: $P(Y \mid X = x)$, how likely $Y$ is among cases where $X$ happened to be $x$.
- **Doing**: $P(Y \mid \text{do}(X = x))$, how likely $Y$ is if we force $X$ to $x$.

They differ when a **confounder** $Z$ causes both $X$ and $Y$. Pearl calls the three levels of causal thinking a **ladder**: association (seeing), intervention (doing), and counterfactuals ("what would have happened if I had acted differently?").

**Tools.**

- **Randomised experiments** ([[ab-test]]): random assignment cuts every link into the treatment, so confounders cannot bias the result.
- **Causal diagrams**: arrows from cause to effect, as in a [[bayes-nets|Bayesian network]], that say what the analyst assumes. They show which variables to adjust for, and which to leave alone.
- **Adjustment**: compare like with like by splitting data by the confounder.

**Where you meet it.** Medicine, economics, policy, product experiments, and any decision where you will act on a finding.

**What it is not.** It is not the same as prediction. A model can predict well from effects of a cause (a smoker's yellow fingers predict lung cancer) and be useless for deciding what to do (cleaning the fingers).

**How to think about it.** Data tell you about the world as it was generated. Cause tells you about a world you will change. To cross from one to the other you need assumptions, written down as a causal model, or an experiment. Be wary of [[selection-bias]] and of the way [[sampling-stats|samples]] are gathered, which can create links that are not real. Causal models are [[bayes-nets]] with arrows given a meaning.

?? What is the difference between $P(Y \mid X = x)$ and $P(Y \mid \text{do}(X = x))$?
- There is no difference.
- *The first looks at cases where X happened to be x; the second asks what happens when we force X to be x.
- The first is always larger.
- The second needs no data.
>> Seeing includes the influence of confounders; doing removes it.

## 3
**Simpson's paradox in a real dataset.** Charig and colleagues (1986) compared two treatments for kidney stones: open surgery (A) and keyhole surgery (B).

| Stone size | Treatment A | Treatment B |
|---|---|---|
| Small | 81 of 87 succeed (93%) | 234 of 270 succeed (87%) |
| Large | 192 of 263 succeed (73%) | 55 of 80 succeed (69%) |
| **All** | 273 of 350 (78%) | 289 of 350 (83%) |

A is better for small stones and for large stones. Yet B looks better overall. Why? Doctors gave the harder cases (large stones) to A more often: 263 of A's 350 patients had large stones, against only 80 of B's. Stone size is a **confounder**: it affects both the treatment chosen and the outcome.

**Adjusting.** Which treatment is better for the typical patient? Weight each group by how common it is across all 700 patients: 357 small, 343 large.

- A: $(0.931 \times 357 + 0.730 \times 343) / 700 \approx 0.83$
- B: $(0.867 \times 357 + 0.688 \times 343) / 700 \approx 0.78$

After adjusting, A is better, 83% against 78%. This is the **back-door adjustment**:

$$P(Y \mid \text{do}(X)) = \sum_z P(Y \mid X, Z = z)\, P(Z = z)$$

**A warning.** The data alone do not say whether to adjust. In this example stone size comes before the choice of treatment, so adjust. If the third variable were a result of the treatment, adjusting would make the answer worse. The causal diagram decides.

?? In the kidney stone data, why does B look better overall although A is better in each group?
- B is secretly the better treatment.
- *A was given more of the hard cases (large stones), which pulls down its overall success rate.
- The numbers contain mistakes.
- Small stones are easier to count.
>> The mix of patients differed between treatments, so the overall comparison is not like with like.

## 4
```python
import pandas as pd

# df has columns: treatment (0/1), outcome (0/1), stone_size ("small"/"large")
def adjusted_effect(df):
    weights = df["stone_size"].value_counts(normalize=True)          # P(Z = z)
    rates = df.groupby(["stone_size", "treatment"])["outcome"].mean() # P(Y | X, Z)
    return {t: sum(rates[(z, t)] * w for z, w in weights.items()) for t in (0, 1)}
```

With the DoWhy library the steps are explicit: state the model, check it can be answered from the data, estimate, then try to break it.

```python
from dowhy import CausalModel
model = CausalModel(data=df, treatment="t", outcome="y", common_causes=["z"])
estimand = model.identify_effect()
estimate = model.estimate_effect(estimand, method_name="backdoor.linear_regression")
refutation = model.refute_estimate(estimand, estimate, method_name="placebo_treatment_refuter")
```

**Methods by situation.**

| Situation | Method |
|---|---|
| You can randomise | A/B test ([[ab-test]]) |
| Confounders are measured | Adjustment, matching, inverse-probability weighting, augmented inverse-probability weighting |
| Many confounders | Double machine learning (Chernozhukov and colleagues, 2018) |
| An outside "nudge" affects only the treatment | Instrumental variables |
| Before-and-after with a comparison group | Difference-in-differences |
| A sharp cut-off decides treatment | Regression discontinuity |

**Failure modes.**

- **Unmeasured confounders** can't be adjusted away. Sensitivity analysis asks how strong a hidden confounder would have to be to erase the result.
- **Adjusting for the wrong variable**: conditioning on a consequence of both cause and effect (a collider) creates a link that was not there.
- **Selection into the data** ([[selection-bias]]).
- **Machine learning is not a shortcut**: flexible models fit correlations, including false ones. Use them inside the estimator, not instead of the causal assumptions.

?? What can go wrong if you adjust for a variable that is a consequence of both the treatment and the outcome?
- Nothing, adjusting is always safe.
- *You can create a false link between them, and your estimate becomes biased.
- The sample size doubles.
- The treatment becomes randomised.
>> Conditioning on a collider opens a path that was closed.

## 5
**Foundations.** Neyman and Rubin developed the potential-outcomes view, where each person has an outcome with and without the treatment, only one of which is ever seen. Pearl (2000, *Causality*) built structural causal models and the do-calculus, which tells you when a causal question can be answered from observational data. Imbens and Rubin (2015) is the standard text on the potential-outcomes approach. Fisher's randomised experiments of the 1920s remain the gold standard.

**Causal learning and AI.** Schölkopf and colleagues (2021) argued that machine learning needs causal representations to generalise when conditions change, instead of exploiting fragile patterns ([[generalisation]]). A model that has only learned correlations can fail when the world shifts, and cannot say what an action will do.

**Language models and cause.** Kıcıman and colleagues (2023) tested large language models on causal tasks such as picking out the cause in a pair of variables and found strong results on some benchmarks, suggesting they could help people build causal diagrams by supplying domain knowledge. Zečević and colleagues (2023) argued that this success may reflect repeating causal statements found in text rather than real causal reasoning, calling such models "causal parrots". Both views are live.

**What is still unknown.**

- How to discover causal structure from raw, high-dimensional data such as video, without being told the variables.
- How to be sure a model's causal claims hold when the data come from a different setting.
- Whether language models can reliably propose and critique causal assumptions, and how to test them on questions where the text of the internet cannot supply the answer ([[world-models]]).

?? What did Schölkopf and colleagues (2021) argue?
- That correlations are all machine learning needs.
- *That learning causal representations could help models keep working when conditions change.
- That language models are perfect at cause.
- That experiments are unnecessary.
>> Patterns that are causal stay true when the world shifts; spurious ones break.

@@ utility
say: Utility puts a number on how much an outcome is worth to you, so a machine can weigh value against probability and choose the action with the best expected result.
mixup: Utility is not the same as money or happiness in a simple sense. It is whatever score you decide the outcomes deserve, and it is often not proportional to money: one more pound matters less to a rich person than to a poor one.
real: In 1738 Daniel Bernoulli addressed the St Petersburg paradox: a coin-tossing game with an infinite average payout, which no sensible person would pay much to play. His answer was that the value of money to a person grows more slowly the more they already have, so a pound matters less to a rich person than to a poor one, and the real worth of the game is finite. This is an early and influential statement of diminishing marginal utility, an idea at the base of modern decision theory.

## 1
You are offered a choice: take £10 for sure, or toss a coin and win £25 if it lands heads and nothing if tails. Which do you pick?

If you think "on average the coin gives £12.50, which beats £10", you are weighing **how much** you get by **how likely** it is. If you think "I want my £10 for certain", you are also weighing how much a surprise nothing would hurt you.

Both are sensible. They differ in how much each outcome is **worth** to you. Giving each outcome a number for how good it is, so you can compare, is called assigning **utility**. A machine that must choose can do the same: score every possible outcome, weigh each score by its chance, and pick the choice with the best total.

?? In the coin choice, why might a careful person still take the £10?
- Because £12.50 is less than £10.
- *Because how much an outcome is worth to a person can depend on risk, not only on the amount of money.
- Because coins are always unfair.
- Because they cannot do sums.
>> Utility captures how much outcomes matter to you, and that is not always proportional to money.

## 2
**Utility** is a number $U(\text{outcome})$ that says how much you want that outcome. Given uncertainty, a rational choice is the action with the highest **expected utility**:

$$EU(a) = \sum_{o} P(o \mid a)\, U(o)$$

This is an [[average]] of the utilities of the outcomes, weighted by their [[probability|probabilities]].

**Why it matters.** It turns a vague question ("what should I do?") into arithmetic, and it forces you to be explicit about two things: what you believe (the probabilities) and what you want (the utilities). Von Neumann and Morgenstern (1944) showed that if your choices obey a few sensible rules (such as consistency in your preferences), they behave *as if* you were maximising expected utility.

**Where you meet it.** Recommendation, pricing and insurance decisions; medical decisions weighing treatment benefit against risk; self-driving cars trading speed against safety; and every system trained to maximise a reward ([[rational-agent]], [[goals]]).

**What it is not.** It is not a promise that people act like this: Kahneman and Tversky's work on prospect theory (1979) showed that real choices depart from expected utility in predictable ways. And it is not a measure of "happiness" that you can add up between people.

**How to think about it.** Expected utility splits decisions into beliefs and values. Beliefs come from the machinery of probability ([[bayes-nets]]). Values are the utilities. This is the base of [[mdp|sequential decisions]], [[game-search]] (score the end positions), [[decision-networks]], [[value-of-information]] and [[cost-sensitive|cost-sensitive learning]]. In AI the hard part is not the arithmetic; it is deciding what to value ([[alignment]]).

?? What two things does expected utility combine?
- Speed and memory.
- *How good each outcome is, and how likely each outcome is.
- Cost and colour.
- Past and future.
>> Each outcome's value is weighted by its probability and the weighted values are added up.

## 3
**Risk attitudes by hand.** You have 100 points of wealth. A bet either doubles it (heads) or halves it (tails), each with probability 0.5.

- **Expected wealth**: $0.5 \times 200 + 0.5 \times 50 = 125$. A risk-neutral person (utility equal to wealth) takes the bet, since 125 beats 100.
- **With logarithmic utility**, $U(w) = \ln w$: $0.5 \ln 200 + 0.5 \ln 50 = 0.5 \times (5.298 + 3.912) = 4.605$, and $\ln 100 = 4.605$. The two are exactly equal: this person is indifferent.

The logarithm captures that losing half hurts more than gaining double helps. This shape is **risk-averse**: it is concave. It is also why people buy insurance: a small certain payment beats a small chance of ruin.

**The St Petersburg game.** A fair coin is tossed until it first lands heads. If that takes $k$ tosses you win $2^k$ pounds. The expected payout is $\tfrac{1}{2} \cdot 2 + \tfrac{1}{4} \cdot 4 + \tfrac{1}{8} \cdot 8 + \dots = 1 + 1 + 1 + \dots$, which grows without limit. With log utility, the terms $\tfrac{k \ln 2}{2^k}$ add up to a finite value: $2 \ln 2 \approx 1.39$ utility, which equals the log of 4 pounds. A person with that utility would pay up to about £4, which is in the region of what people say they would pay, not infinity.

**A decision table.** Umbrella choice, with a 30% chance of rain: carrying one costs a little (utility 70 when dry) and saves you when wet (80); leaving it is best when dry (100) and worst when wet (0).

- Take it: $0.3 \times 80 + 0.7 \times 70 = 73$
- Leave it: $0.3 \times 0 + 0.7 \times 100 = 70$

Take the umbrella.

?? A person with utility $\ln w$ is offered a 50-50 bet to double or halve their wealth of 100. What do they do?
- Always take the bet.
- *They are exactly indifferent, since expected log wealth equals log of 100.
- Always refuse.
- It depends on the weather.
>> Both sides average to $\ln 100 = 4.605$.

## 4
```python
def expected_utility(action, outcomes, utility):
    """outcomes[action] is a list of (probability, outcome) pairs."""
    return sum(p * utility(o) for p, o in outcomes[action])

def best_action(actions, outcomes, utility):
    return max(actions, key=lambda a: expected_utility(a, outcomes, utility))

outcomes = {"take": [(0.3, "wet_carrying"), (0.7, "dry_carrying")],
            "leave": [(0.3, "wet_no_umbrella"), (0.7, "dry_no_umbrella")]}
u = {"wet_carrying": 80, "dry_carrying": 70, "wet_no_umbrella": 0, "dry_no_umbrella": 100}
print(best_action(["take", "leave"], outcomes, u.get))     # take
```

**Where the utilities come from in practice.**

- **Business rules**: money, with penalties for risk or for breaching a promise.
- **Elicitation**: ask people to choose between gambles ("standard gamble") to find how much they value outcomes.
- **Learned**: from human comparisons ([[rlhf]], [[reward-models]]) or from observed behaviour (inverse reinforcement learning).
- **Multiple goals** must be combined, by weights or by constraints ([[multi-goal]]).

**Failure modes.**

- **Specifying the wrong utility** produces an agent that does exactly what you scored, and not what you meant ([[spec-gaming]]).
- **Ignoring tail risk**: an average can hide a rare, catastrophic outcome. Add risk measures (variance, worst-case, conditional value at risk).
- **Overconfident probabilities** lead to confident wrong choices ([[calibration]]).
- **Utility is only defined up to scale and shift**: $aU + b$ with $a > 0$ gives the same choices, so you cannot compare utilities between people without an extra assumption.
- **Unequal costs of errors**: a missed cancer costs more than a false alarm, so thresholds should come from utilities, not from 0.5 ([[cost-sensitive]]).

?? Why is it risky to rely only on the average (expected) outcome?
- Averages cannot be computed.
- *A rare but catastrophic outcome can be hidden inside a good-looking average.
- Averages are always too high.
- They ignore probability.
>> Expected value says nothing about the spread, so tail risks may need separate treatment.

## 5
**Foundations.** Bernoulli (1738) proposed diminishing utility; von Neumann and Morgenstern (1944) gave the axioms; Savage (1954) extended them to subjective probability. Allais (1953) exposed a pattern of human choices that breaks the axioms, and Kahneman and Tversky (1979) built prospect theory to describe real behaviour.

**Utility in AI.** Russell and Norvig's textbook frames an AI system as an agent maximising expected utility ([[rational-agent]]). Stuart Russell's *Human Compatible* (2019) argued that the danger lies in giving a powerful system a fixed objective, because it will pursue it literally; he proposed machines that are uncertain about human preferences and learn them from our behaviour. Christiano and colleagues (2017) trained agents from human comparisons rather than a written reward, the starting point of [[rlhf]].

**Goodhart effects.** Skalse and colleagues (2022) formalised reward hacking, showing that under quite general conditions optimising a proxy reward can fail to help or hurt the true objective. Gao and colleagues (2022) measured the same effect with learned reward models in language-model training.

**What is still unknown.**

- How to specify what a system should value when we ourselves are unsure, disagree, or change our minds over time.
- Whether a system trained from messy human feedback ends up with anything like a utility function, and how to find out ([[goals]], [[values]]).
- How to aggregate the preferences of many people fairly into one objective.

?? What did Skalse and colleagues (2022) formalise?
- That proxies always match the true goal.
- *That optimising a proxy reward can fail to improve, or even harm, the true objective.
- That utilities are always numbers between 0 and 1.
- That models should have no reward.
>> It is a precise statement of Goodhart's law for reward functions.

@@ mdp
say: A Markov decision process models choosing actions over time, where each action changes the situation and brings rewards, and the aim is a plan that gives the best total reward in the long run.
mixup: The best action is not the one with the best immediate reward. A good decision-maker sometimes accepts a small cost now, like a detour or a lost piece, for a larger reward later, and the discount and the value of each situation are what make that comparison possible.
real: In 1957 the American mathematician Richard Bellman, working at the RAND Corporation, published *Dynamic Programming*, which showed how to solve long chains of decisions by working out the value of each situation from the values of the ones that follow. In 1960 Ronald Howard's book *Dynamic Programming and Markov Processes* set out the decision-process framework as it is used now. This is the mathematics under reinforcement learning, which trained programs to play Go and Atari games.

## 1
You are in a corridor with a treasure at the far end. Each time you try to step forward there is a chance you slip and stay where you are. You don't just want the treasure: you want it soon, because a treasure now is worth more to you than one much later.

At every moment you ask: "Where am I? What can I do? What might happen next? What will I get?" Then you choose. Whatever you choose changes where you are, and that changes the next choice.

This is **sequential decision-making**, and a **Markov decision process** is the way to write it down. The key idea is that what you do now has consequences down the line, so you can't judge a choice by the next step alone. You judge it by the whole future it leads to.

?? Why can't you judge an action only by the reward it gives immediately?
- Because rewards never arrive.
- *Because it also changes the situation, which affects all later rewards.
- Because the corridor is long.
- Because treasure is not worth anything.
>> In a sequence of decisions, an action's value includes where it leads.

## 2
A **Markov decision process** (MDP) has five parts:

- **states** $S$: the situations you can be in ([[state-space]]),
- **actions** $A$: what you can do in each state,
- **transitions** $P(s' \mid s, a)$: the chance of ending in $s'$ if you do $a$ in $s$,
- **rewards** $R(s, a, s')$: the score you receive,
- a **discount** $\gamma$ between 0 and 1: how much less a reward is worth for each step it is delayed.

The **Markov** part says the future depends only on the current state and action, not on how you got there ([[markov]]).

A **policy** $\pi$ says which action to take in each state. Its **value** $V^\pi(s)$ is the total discounted reward you can expect by following it from $s$. The goal is the best policy. The key fact is the **Bellman equation**: the value of a state is the best, over actions, of the immediate reward plus the discounted value of where you may land.

$$V^*(s) = \max_a \sum_{s'} P(s' \mid s, a)\,\big[R(s, a, s') + \gamma V^*(s')\big]$$

**Where you meet it.** Game-playing AI, robots, inventory and pricing, recommendation, and anything where today's choice shapes tomorrow's options ([[reinforcement]]).

**What it is not.** It is not a single choice under uncertainty (that is [[utility]] alone). And it assumes you can see the state; when you can't, see [[pomdp]].

**How to think about it.** An MDP is utility stretched over time. Each step contributes a reward, discounted, and the Bellman equation turns an endless future into a one-step look-ahead plus a value. Methods that learn without being given the model, such as [[q-learning]], [[td-learning]] and [[policy-gradient]], all estimate these values from experience ([[bandits]] are the one-step case). [[value-iteration]] solves it directly when the model is known.

?? What does the discount $\gamma$ do?
- It lowers the cost of actions.
- *It makes a reward worth less the longer you wait for it.
- It removes the Markov property.
- It sets the number of states.
>> With $\gamma = 0.9$, a reward one step away is worth 0.9 of itself, two steps away 0.81, and so on.

## 3
**A three-cell corridor.** States: cell 1, cell 2 and the goal. In cells 1 and 2 the only action is "forward". It works with probability 0.8, otherwise you stay put. Arriving at the goal gives +10; nothing else gives a reward. Discount $\gamma = 0.9$.

**Solving it by hand.** Write $V_1$ and $V_2$ for the values of cells 1 and 2 (the goal ends the game, value 0).

- Cell 2: $V_2 = 0.8 \times 10 + 0.2 \times 0.9 \times V_2$. So $V_2 (1 - 0.18) = 8$ and $V_2 = 8 / 0.82 \approx 9.76$.
- Cell 1: $V_1 = 0.8 \times 0.9 \times V_2 + 0.2 \times 0.9 \times V_1$. So $V_1 (0.82) = 0.72 \times 9.76$ and $V_1 \approx 8.57$.

**Or by repeating the update** (this is value iteration), starting from all zeros:

| Round | $V_1$ | $V_2$ |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 0 | 8.00 |
| 2 | 5.76 | 9.44 |
| 3 | 7.83 | 9.70 |
| ... | ... | ... |
| limit | 8.57 | 9.76 |

Each row uses the values from the row above. The values settle because every round, errors shrink by a factor of $\gamma$.

**Reading off the plan.** With several actions, you would pick in each state the action that gives the largest bracket in the Bellman equation. That is the best policy. Notice that cell 1 is worth less than cell 2 simply because it is further from the reward: the discount at work.

**A rule of thumb.** The effective horizon is about $1 / (1 - \gamma)$ steps: with $\gamma = 0.9$ you look about 10 steps ahead; with $0.99$, about 100.

?? In the table, why does $V_1$ end lower than $V_2$?
- Cell 1 has a smaller reward.
- *Cell 1 is one step further from the reward, so the discount shrinks its value.
- It is a mistake.
- Cell 2 has two actions.
>> Reaching the goal from cell 1 takes longer on average, so the same reward is discounted more.

## 4
```python
import numpy as np

def value_iteration(P, R, gamma, tol=1e-8):
    """P[a, s, t]: chance of moving s -> t under action a.
       R[s, a]: expected immediate reward."""
    V = np.zeros(P.shape[1])
    while True:
        Q = R + gamma * np.einsum("ast,t->sa", P, V)   # value of each action in each state
        V_new = Q.max(axis=1)
        if np.abs(V_new - V).max() < tol:
            return V_new, Q.argmax(axis=1)             # values and the greedy policy
        V = V_new

# the corridor: states are cell 1, cell 2, goal; one action, "forward"
P = np.array([
    [
        [0.2, 0.8, 0.0],
        [0.0, 0.2, 0.8],
        [0.0, 0.0, 1.0],
    ],
])
R = np.array([
    [0.0],
    [8.0],      # 0.8 x 10 expected when moving forward from cell 2
    [0.0],
])
print(value_iteration(P, R, 0.9)[0])                   # about [8.57, 9.76, 0]
```

**Choosing a method.**

| Situation | Method |
|---|---|
| Small model known | value iteration or policy iteration |
| Model unknown, small | tabular Q-learning ([[q-learning]]) |
| Model unknown, huge or continuous | deep reinforcement learning ([[deep-rl]]) |
| Only logged data, no new trials | offline reinforcement learning ([[offline-rl]]) |
| One decision with no future effect | a bandit ([[bandits]]) |

**Practical points.**

- **Reward design is the hard part.** An agent will find loopholes in a badly written reward ([[spec-gaming]]).
- **The Markov assumption** is something you build in, by putting enough in the state: if velocity matters, include it. Stacking past frames in Atari agents is the same repair.
- **Discount choice** changes behaviour: too small and the agent is short-sighted; near 1 and learning becomes slow and unstable.
- **Exploration** matters when learning: an agent that never tries anything new may never discover the best action.
- **Debugging**: check that values are higher closer to rewards, visualise the policy, and test on a tiny version where you can solve exactly.

?? Why do designers put velocity into the state of a game-playing agent?
- To make the screen look better.
- *To keep the Markov property: the current state should contain what is needed to predict what happens next.
- Because velocity is a reward.
- To reduce the number of actions.
>> If the state leaves out something important, the "future depends only on the present" assumption is false.

## 5
**From theory to practice.** Puterman's *Markov Decision Processes* (1994) is the standard reference for the exact theory. Sutton and Barto's *Reinforcement Learning: An Introduction* made the learning side a field of its own. Mnih and colleagues (2015) showed that a single network, Deep Q-Network, could learn to play dozens of Atari games from the screen alone, and AlphaGo (2016) combined these ideas with search ([[deep-rl]], [[mcts]]).

**Language models as decision makers.** Training a chat model from human preferences casts it as a decision problem with a reward from a learned judge ([[rlhf]]). More recently, systems such as DeepSeek-R1 (2025) were trained with reinforcement learning against automatic checks of maths and code answers, which produced long reasoning chains ([[rl-verifiable]]). Chen and colleagues (2021) took a different route with the Decision Transformer, treating reinforcement learning as predicting the next action from a desired return, using a [[transformer]].

**Agents.** A tool-using agent works through many steps where each action changes the world and the next input. Training such agents over long tasks, with rewards that arrive only at the end, is an active area of work ([[agent]], [[rl-agents]]).

**What is still unknown.**

- **Credit assignment** over very long horizons: which of a thousand steps deserves the praise or blame?
- **Specifying rewards** that capture what people want and cannot be gamed.
- **Safe exploration**: how to learn from trial and error in settings where mistakes are costly.
- **Generalising** across tasks, rather than learning each one from scratch.

?? What was new in the Decision Transformer (Chen and colleagues, 2021)?
- It removed the need for rewards from the data.
- *It treated reinforcement learning as sequence prediction: given a desired return, predict the actions.
- It solved the credit assignment problem.
- It only worked for text.
>> Conditioning a sequence model on the return you want lets ordinary supervised training stand in for a reinforcement-learning algorithm.

@@ game-search
say: To play a two-player game well, a program searches ahead through the moves and replies, assuming the opponent also plays well, and picks the move whose worst case is best.
mixup: A chess program does not look at every possible game, which would take far longer than the universe has existed. It searches a limited number of moves ahead, scores the positions at the edge of its search with an estimate, and cuts off branches that cannot matter.
real: In May 1997 IBM's Deep Blue beat the world chess champion Garry Kasparov in a six-game match, 3.5 to 2.5. Deep Blue was a specialised machine that searched on the order of 200 million chess positions per second. The match was played after Kasparov had beaten an earlier version of the machine in 1996, and it is remembered as the moment a computer first defeated a reigning world champion in a standard-time match.

## 1
Think of how you plan in noughts and crosses. You think: "If I go here, they will go there, and then I can go here..." You imagine the whole conversation of moves, and at every step you assume the other player will pick whatever is best **for them**, not what is best for you.

That is the core of game search. Don't plan for a friendly opponent; plan for a clever one. Look ahead as far as you can, and choose the move that leaves you in the best position **even if they answer perfectly**.

A computer does this too, but it can look at millions of positions a second. When a game is too big to look to the end, it looks a few moves ahead and uses a score to say who seems to be winning.

?? When planning your move, why assume the opponent plays well?
- Because opponents never make mistakes.
- *So the move you choose is good even against their best reply.
- Because it is more fun.
- Because the rules say so.
>> Choosing the move with the best worst-case guarantees a result at least that good against any reply.

## 2
**Game search** looks ahead through a **game tree**: each node is a position, each branch a legal move, and turns alternate between you and your opponent ([[search]]).

**Minimax** is the standard method. Give every end position a score from your point of view (win +1, draw 0, loss −1, or a richer number: [[utility]]). Then work backwards:

- At your turn (a **max** node), take the highest of the child scores.
- At the opponent's turn (a **min** node), take the lowest of the child scores.

The value at the root is what you can guarantee against best play, and the move that reaches it is your best move.

**Why it is hard.** Chess has about 35 legal moves in a typical position and games last around 80 plies (half-moves), so the full tree has roughly $35^{80} \approx 10^{123}$ paths. Go has about 250 moves per position. Nobody can search to the end. So programs:

- **cut off** the search at a fixed depth and score the position with an **evaluation function** (in chess, material counts: pawn 1, knight and bishop 3, rook 5, queen 9, plus position features);
- **prune** branches that cannot change the answer ([[alpha-beta]]);
- **sample** instead of enumerating ([[mcts]]).

**Where you meet it.** Chess and checkers programs, board-game apps, and anywhere an adversary or worst case matters, such as security.

**What it is not.** It does not suit games where you cannot see the whole position (poker), or with luck ([[chance-games]]), without changes.

**How to think about it.** Game search is [[search]] with two minds. Utility ([[utility]]) scores the end of the line, and the two players pull the score in opposite directions. Everything after Deep Blue is a way to make the look-ahead smarter or the scores better.

?? What does a "min" node do?
- It picks the highest score for you.
- *It models the opponent choosing the reply that is worst for you, so it takes the lowest score.
- It ends the game.
- It counts the pieces.
>> The opponent is assumed to minimise your score, so the node takes the smallest child value.

## 3
**Minimax by hand.** You (max) choose one of three moves, B, C or D. After each, the opponent (min) picks a reply. The resulting scores are:

| Your move | Opponent's replies lead to | Opponent picks (min) |
|---|---|---|
| B | 3, 12, 8 | 3 |
| C | 2, 4, 6 | 2 |
| D | 14, 5, 2 | 2 |

You choose the maximum of 3, 2, 2, so you play **B** and can guarantee at least 3. Move D has the biggest possible prize (14) but a clever opponent would steer to 2, so a hopeful look would mislead you.

**Alpha-beta pruning** gets the same answer by skipping work. Process B first: its value is 3, so you already know you can get 3.

- Move C: its first reply gives 2. Whatever else the opponent offers, they will pick something no larger than 2, which is already worse than your 3. **Skip the rest (4 and 6).**
- Move D: replies 14, then 5, then 2. Only the last one shows it is no better. Nothing to skip.

Seven of nine leaves were examined, same answer. With good move ordering, alpha-beta examines about $\sqrt{b^d}$ positions instead of $b^d$, so it can look about twice as far in the same time.

**Small game, full answer.** Noughts and crosses has 255,168 distinct possible games and 5,478 reachable positions. Minimax over the whole tree shows that with best play it is a draw, so no strategy beats a perfect opponent.

?? In the example, why can you skip the replies 4 and 6 under move C?
- They are impossible.
- *The opponent can already hold you to 2 or less there, which is worse than the 3 you can get from B.
- They are larger numbers.
- Alpha-beta never skips anything.
>> Once a branch is shown to be no better than an option you already have, its remaining leaves can't change the choice.

## 4
```python
def alphabeta(state, depth, alpha, beta, maximising, moves, apply, evaluate):
    if depth == 0 or not moves(state):
        return evaluate(state)                   # score from the maximiser's view
    if maximising:
        best = float("-inf")
        for m in moves(state):
            best = max(best, alphabeta(apply(state, m), depth - 1, alpha, beta, False, moves, apply, evaluate))
            alpha = max(alpha, best)
            if alpha >= beta: break              # opponent will avoid this branch
        return best
    best = float("inf")
    for m in moves(state):
        best = min(best, alphabeta(apply(state, m), depth - 1, alpha, beta, True, moves, apply, evaluate))
        beta = min(beta, best)
        if alpha >= beta: break
    return best
```

**What strong classical engines add.**

- **Move ordering**: try the most promising moves first (captures, the previous best move), since pruning depends on it.
- **Iterative deepening and a transposition table**: reuse results when different move orders reach the same position.
- **Quiescence search**: don't stop in the middle of a capture sequence; keep going until the position is calm.
- **Evaluation function**: hand-tuned in early engines. Stockfish now uses a small neural network (NNUE) on top of fast search.
- **Opening books and endgame tables**: stored perfect play for short positions.

**Failure modes.**

- **Horizon effect**: a program pushes a disaster just beyond its search depth and thinks it has avoided it.
- **Evaluation errors** near the cut-off mislead everything above them.
- **Wrong game model**: minimax assumes both sides see everything and nothing is random. Poker and card games need different methods (see depth 5).
- **Debugging**: test against known tactical puzzles, and compare pruned and unpruned search at small depths: the two must return identical values.

?? What is the horizon effect?
- The board gets smaller near the end.
- *A program delays an unavoidable loss until after its search depth and wrongly believes it has avoided it.
- The opponent can't be seen.
- A long game becomes a draw.
>> The search cannot see beyond its cut-off, so bad events can be hidden just past it.

## 5
**Origins.** Shannon (1950) described how a computer could play chess with minimax and an evaluation function. Alpha-beta pruning was developed through the late 1950s and 1960s. Schaeffer and colleagues (2007) used massive search to solve checkers: with perfect play it is a draw.

**Search plus learning.** Silver and colleagues (2016, 2017, 2018) showed with AlphaGo, AlphaGo Zero and AlphaZero that a neural network, trained by self-play, can provide both the evaluation and a guide for which moves to try, and combined with Monte Carlo tree search it beat the strongest Go programs and, for AlphaZero, chess and shogi engines, with no human games to learn from ([[mcts]]). Ruoss and colleagues (2024) showed that a transformer trained on engine-annotated positions can play chess at grandmaster level with no search at all, suggesting that part of search can be absorbed into a network.

**Hidden information and many players.** Poker needs methods that reason about what the opponent might hold. Brown and Sandholm's Libratus (2017) beat top professionals at two-player poker, and their Pluribus (2019) beat strong professionals in six-player poker. Meta's Cicero (2022) combined language and planning to play the negotiation game Diplomacy at a strong human level ([[game-theory]]).

**What is still unknown.**

- How to search when there is no clear way to score a position, as in open-ended conversations or real life.
- How much of the planning can be moved inside a network, and how much needs explicit look-ahead.
- How to guarantee that a learned system is not exploitable by an opponent who finds its blind spots.

?? What did Ruoss and colleagues (2024) show about chess?
- A transformer can never play chess.
- *A transformer trained on engine-annotated positions can play at grandmaster level without searching.
- Search is not needed in any game.
- Chess is solved.
>> It suggests a network can absorb much of what search used to provide, at least in chess.

@@ genetic
say: Evolutionary search keeps a population of candidate solutions, scores them, and breeds the better ones with random mixing and small changes, so the population improves over generations.
mixup: Evolutionary search is not a simulation of biology, and it isn't just random guessing. Randomness provides the new variations, but selection keeps what works, which makes it far more effective than guessing, and also unable to see a distant better answer that needs a worse step first.
real: A satellite antenna shaped by an evolutionary algorithm flew in space. NASA's Space Technology 5 mission launched three small satellites in 2006, and the antenna on them was designed by Hornby, Lohn and colleagues using a computer program that bred designs, scored each in simulation and kept the best. The final shape looks like a bent paper clip, nothing an engineer would sketch, and it met the mission's demanding requirements.

## 1
A gardener wants the sweetest tomatoes. She plants a hundred varieties, tastes the fruit, saves seeds only from the sweetest plants, and sows them next year. Sometimes two good plants cross, sometimes a seed turns out slightly different. Year after year the tomatoes get sweeter.

She never needed to understand tomato chemistry. She only needed three things: **variety** (many different plants), a way to **judge** them (taste), and a rule that **better ones have more offspring**.

**Evolutionary search** does this with computer answers instead of plants. Start with many random guesses. Score each one. Keep and mix the better ones, add small random changes, and repeat. After many rounds, the guesses are good.

?? What three things does the gardener need for the tomatoes to improve?
- Sunshine, water and soil.
- *Variety, a way to judge, and better ones leaving more offspring.
- A computer, a map and a rule book.
- Only luck.
>> Variation, scoring and selection are the whole engine, whether in a garden or in a program.

## 2
**Evolutionary search** (including genetic algorithms) works on a **population** of candidate solutions. Each has a **genome**, a list of numbers or symbols that describes it, and a **fitness**: its score. Each generation:

1. **Select** parents, favouring higher fitness (for example, pick three at random and keep the best: a tournament).
2. **Crossover**: combine parts of two parents to make a child.
3. **Mutate**: change a small part at random.
4. **Replace** the old population with the new, often keeping the best one unchanged (elitism).

Repeat until the fitness is good enough or time runs out.

**Where you meet it.** Designing antennas, circuits, wings and layouts, tuning settings, scheduling, game-playing programs and neural network designs (neuroevolution).

**What it is not.** It is not [[gradient-descent]]: it needs no slope, only a score, so it works when the problem can't be differentiated, such as a physical simulation or a discrete design. It is also not blind luck: selection steers it.

**How to think about it.** Evolutionary search is [[search]] by a crowd. Rather than one explorer, hundreds explore at once, and the crowd shares good discoveries through crossover. It is a close relative of [[local-search]] and [[annealing]] (they keep one candidate; evolution keeps many). The scoring is the job you give it: the algorithm only ever finds what the fitness function rewards ([[spec-gaming]]). Today the mutation step is being handed to language models, which propose sensible changes (see depth 5).

?? Why can evolutionary search work on problems where gradient descent cannot?
- It is always faster.
- *It only needs a score for each candidate, not a slope of how the score changes.
- It never uses randomness.
- It cannot be applied to physical designs.
>> Judging and breeding candidates does not require derivatives.

## 3
**One generation by hand.** Task: find a 4-bit string with as many 1s as possible (fitness = number of 1s). Population of four:

| String | Fitness |
|---|---|
| 1100 | 2 |
| 0100 | 1 |
| 0111 | 3 |
| 1000 | 1 |

**Select.** Fitter strings are more likely to be chosen: 0111 (3) and 1100 (2) are picked as parents.

**Crossover** after the second bit:

- Child one takes the first half of 1100 (11) and the second half of 0111 (11): **1111**.
- Child two takes the first half of 0111 (01) and the second half of 1100 (00): **0100**.

Child 1111 has fitness 4: the best possible, found in one generation.

**Mutate.** With a small chance per bit (say 1 in 4 here), flip a bit. If 0100 had its third bit flipped it would become 0110 with fitness 2: a random change that happened to help.

**Why it works: the building-block idea.** Parent 0111 had a good right half, and parent 1100 had a good left half. Crossover can combine them in one step, which no single-parent method can do. Mutation alone would need several lucky flips.

**How fast?** If a string has $L$ bits and each is flipped with chance $1/L$, one bit changes per child on average. That is a sensible default: big enough to explore, small enough not to destroy good parents.

?? What does crossover achieve that mutation alone cannot do easily?
- It adds randomness.
- *It combines good parts from two different parents in a single step.
- It reduces the population.
- It scores candidates.
>> Crossover can join two separate good features, while mutation changes one small thing at a time.

## 4
```python
import random

L, N, GENERATIONS = 20, 30, 40
fitness = sum                                               # number of 1s

def tournament(pop, k=3):
    return max(random.sample(pop, k), key=fitness)

def crossover(a, b):
    cut = random.randrange(1, L)
    return a[:cut] + b[cut:]

def mutate(x, rate=1 / L):
    return [1 - g if random.random() < rate else g for g in x]

def random_genome():
    return [random.randint(0, 1) for _ in range(L)]

pop = [random_genome() for _ in range(N)]
for _ in range(GENERATIONS):
    new = [max(pop, key=fitness)]                           # elitism: keep the best
    while len(new) < N:
        new.append(mutate(crossover(tournament(pop), tournament(pop))))
    pop = new
print(fitness(max(pop, key=fitness)))                       # usually 20 or close
```

**Choosing a method.**

| Method | What it evolves | Typical use |
|---|---|---|
| Genetic algorithm | bit strings or lists | scheduling, design choices |
| Evolution strategies, CMA-ES | vectors of real numbers (Hansen and Ostermeier, 2001) | tuning continuous parameters |
| Genetic programming | program trees | symbolic formulas, small programs |
| NSGA-II (Deb and colleagues, 2002) | a set of trade-off solutions | several objectives at once |
| Neuroevolution (NEAT, Stanley and Miikkulainen, 2002) | network structure and weights | small control networks |

**Tools.** DEAP, pymoo, Nevergrad and `pycma` in Python.

**Trade-offs and failure modes.**

- **Fitness evaluation dominates cost.** If one score needs a minute of simulation, 1,000 generations of 100 candidates is about 70 days of single-machine time. Evolution is easy to run in parallel.
- **Premature convergence**: the population becomes all alike and stops exploring. Use larger populations, lower selection pressure, or diversity measures.
- **Deceptive landscapes**: if the way to the best answer goes through worse ones, selection avoids it. Novelty search (Lehman and Stanley, 2011) rewards being different rather than better.
- **No free lunch**: averaged over all possible problems, no search method beats any other (Wolpert and Macready, 1997). Its power comes from matching the problem's structure.
- **Exploiting the scorer**: evolved solutions find loopholes in a simulator. Test the winners in a more accurate setting.

?? What is premature convergence?
- The program stops too early on purpose.
- *The population becomes too similar too soon, so it stops exploring and gets stuck on a mediocre answer.
- The fitness gets too high.
- Mutation becomes impossible.
>> Lost diversity means crossover has nothing new to combine.

## 5
**History.** Holland (1975) set out genetic algorithms in *Adaptation in Natural and Artificial Systems*. Koza popularised genetic programming from the early 1990s. Real and colleagues (2019) used an evolutionary method to design image-classification network architectures, finding networks that matched or beat hand-designed ones. Salimans and colleagues (2017) at OpenAI showed that a simple evolution strategy could train neural network policies for reinforcement-learning tasks, in a form that spreads easily over many machines.

**Language models as mutation.** Random edits to a program nearly always break it. A language model proposes edits that are likely to make sense. Lehman and colleagues (2022) called this evolution through large models. Romera-Paredes and colleagues (2024) used it in FunSearch, which paired a language model with an automatic scorer and found new constructions for a problem in extremal combinatorics (the cap set problem). DeepMind's AlphaEvolve (2025) applied the same idea to improve algorithms, including a way of multiplying 4 by 4 complex-valued matrices with 48 scalar multiplications, improving on Strassen's method of 1969. Fernando and colleagues (2023) in Promptbreeder, and Guo and colleagues (2023) in EvoPrompt, evolved the prompts given to language models ([[prompt-optimisation]]).

**Why this pairing is promising.** The language model brings knowledge of what sensible code or text looks like; evolution brings steady improvement checked by a scorer, which stops the model's usual errors from piling up ([[verification]]).

**What is still unknown.**

- How to keep open-ended exploration going without a fixed score: nature has no fitness function.
- Whether evolution with learned mutations will find ideas that go beyond what the model has already seen.
- How to choose scorers that can't be gamed when the search is very powerful.

?? What does a language model contribute in evolutionary search with language models?
- It replaces the scoring step.
- *It proposes sensible edits to candidates, so that mutations are far more often useful than random changes.
- It removes the population.
- It makes the process slower on purpose.
>> A random edit usually breaks a program; a model's edit often improves it, and an automatic scorer keeps only the good ones.

@@ classical-planning
say: Classical planning describes each action by what must be true before it and what it changes, then searches for a sequence of actions that turns the starting situation into the goal.
mixup: Planning is not the same as doing. A planner only produces a sequence of steps from a model; whether the plan works in the world depends on that model being right and the world staying as predicted.
real: In May 1999 NASA's Deep Space 1 spacecraft ran the Remote Agent experiment, in which software on board planned the craft's activities, ran them, and diagnosed and recovered from faults, with no commands from the ground. It was one of the first times an AI planner took control of a spacecraft. The planning model described each activity by its preconditions and effects, which is close in spirit to classical planning.

## 1
You want to make a cup of tea. You can't pour water until you have a kettle that's full and hot. You can't add a teabag until the cup is out. Each step needs certain things to be true first, and each step changes the world a little: after "boil", the water is hot.

If you know the steps' needs and effects, you can work out a plan without trying anything. You think: "I want tea in a cup. The step that makes that needs hot water and a cup. Hot water needs boiling. Boiling needs a kettle with water..." You work backwards, or forwards, until the steps fit together.

That is **planning**: finding a sequence of steps that gets from how things are now to how you want them. **Classical planning** is the version where everything is known and each step does just what it says.

?? Why can you plan tea-making without trying it?
- Because tea is easy.
- *Because you know what each step needs and what it changes, so you can reason about the order.
- Because kettles do not break.
- Because the plan is random.
>> Knowing each action's preconditions and effects lets you test a plan in your head.

## 2
**Classical planning** assumes the world is fully known, changes only through your actions, and every action has exact effects. A planning problem has:

- an **initial state**: the facts that are true now,
- a **goal**: the facts you want to be true,
- **actions**, each with **preconditions** (what must hold to do it) and **effects** (what it adds and removes).

A **plan** is a sequence of actions such that, starting from the initial state, each action's preconditions hold when it is done and the goal holds at the end. It is [[search]] through [[state-space|states]], where the facts are written in [[logic]].

**Where you meet it.** Logistics and transport scheduling, spacecraft and rover operations, factory control, some robots and game characters ([[robotics]]), and automated workflow tools.

**What it is not.** It is not the same as [[scheduling-time|scheduling]], which decides when and with what resources, though they are often combined. It also does not deal with surprises or probabilities by itself ([[mdp]], [[pomdp]]).

**How to think about it.** The big idea is a language for describing actions: STRIPS (Fikes and Nilsson, 1971) and its successor PDDL. Because actions are described in a common way, one general-purpose planner can solve very different problems, from moving blocks to scheduling a satellite. The expert's picture: planning is search, guided by heuristics that come from relaxing the problem ([[heuristics]]). It connects to [[logic]] (the language), [[search]] (the engine), [[hierarchical-planning]] (planning at several levels) and, today, to how an [[agent]] built on a language model can make plans that are correct.

?? What are the three ingredients that define a classical planning problem?
- A kettle, a cup and a spoon.
- *An initial state, a goal, and a set of actions with preconditions and effects.
- A map, a score and a timer.
- A budget, a team and a deadline.
>> Everything else follows from what is true now, what you want, and what each action can do.

## 3
**Blocks world.** Block A is on the table with block B on top of it. The goal is A on top of B. The hand is empty.

Actions, written with preconditions and effects:

| Action | Needs | Adds | Removes |
|---|---|---|---|
| unstack(x, y) | on(x, y), clear(x), handempty | holding(x), clear(y) | on(x, y), clear(x), handempty |
| putdown(x) | holding(x) | ontable(x), clear(x), handempty | holding(x) |
| pickup(x) | ontable(x), clear(x), handempty | holding(x) | ontable(x), clear(x), handempty |
| stack(x, y) | holding(x), clear(y) | on(x, y), clear(x), handempty | holding(x), clear(y) |

**Start**: on(B, A), ontable(A), clear(B), handempty. **Goal**: on(A, B).

**Searching forwards**, only one action is possible at the start (the hand is empty, and only B is clear), so:

1. **unstack(B, A)**: now holding(B), clear(A), ontable(A).
2. **putdown(B)**: ontable(B), clear(B), handempty.
3. **pickup(A)**: needs ontable(A), clear(A), handempty, all true. Now holding(A).
4. **stack(A, B)**: needs holding(A) and clear(B), both true. Result: on(A, B).

The goal holds, so the plan is four actions. At each step, the planner checks the preconditions against the facts it has built up.

**Working backwards** gives the same plan: the goal on(A, B) is added only by stack(A, B), which needs holding(A) and clear(B), and so on until the facts match the start.

**Why it gets hard.** With a few blocks the search is easy. With many, the number of states grows explosively, which is why planners need guidance.

?? In step 3, why can the hand pick up A?
- A is heavy.
- *Its preconditions hold: A is on the table, nothing is on A, and the hand is empty.
- The goal says so.
- B is no longer in the world.
>> An action can be done exactly when all of its preconditions are true in the current state.

## 4
In PDDL, the standard language, actions look like this:

```
(:action unstack
  :parameters (?x ?y)
  :precondition (and (on ?x ?y) (clear ?x) (handempty))
  :effect (and (holding ?x) (clear ?y)
               (not (on ?x ?y)) (not (clear ?x)) (not (handempty))))
```

A **domain** file holds the actions; a **problem** file holds the objects, the start and the goal. Any planner can read both.

**How planners work.**

- **Forward state-space search** with a strong heuristic, as in Fast Downward (Helmert, 2006) and FF (Hoffmann and Nebel, 2001).
- **Delete relaxation**: ignore what actions remove, solve that easier problem, and use its cost as the heuristic ([[heuristics]]). It is the idea behind the FF heuristic.
- **Landmarks**: facts that must become true in any plan; counting them gives a good guide (the LAMA planner, Richter and Westphal, 2010).
- **Other approaches**: planning as satisfiability ([[sat]]), and partial-order planning, which leaves unneeded ordering undecided.

```
fast-downward.py domain.pddl problem.pddl --search "astar(lmcut())"
```

**Trade-offs.**

- Finding a plan is PSPACE-complete in general (Bylander, 1994), so no planner is fast on every problem. The International Planning Competition, run since 1998, compares planners on shared benchmarks.
- A shortest plan costs far more to find than any plan. Many systems accept a good plan quickly and improve it while time remains.
- **Modelling is the bottleneck.** An action description with a missing precondition gives plans that look valid but fail in the world. Validate plans with an independent checker such as VAL, and simulate.
- **Debugging**: when no plan is found, ask whether the goal is reachable at all; relax constraints one at a time and see which makes a plan appear.

?? What is the idea behind "delete relaxation"?
- Delete the goal.
- *Ignore what actions remove, so the problem becomes easy, and use its solution cost as a guess for the real one.
- Delete the plan after finishing.
- Remove all preconditions.
>> Facts that only ever get added are easier to plan for, and the relaxed cost serves as a good heuristic.

## 5
**History.** Fikes and Nilsson's STRIPS (1971) was built for the Shakey robot. McDermott and colleagues (1998) created PDDL for the first planning competition. A turning point came in the late 1990s and 2000s, when heuristics from relaxed problems and landmarks (Hoffmann and Nebel, 2001; Helmert, 2006) made planners far faster. Planning of this kind has been used in space operations, as in the Deep Space 1 experiment, and in logistics.

**Planning with language models.** Language models write plausible plans but often break the rules: Valmeekam and colleagues (2022, 2023), in PlanBench and a follow-up, found that models were poor at generating correct plans for standard planning problems such as blocks world, and weak at telling when a plan is wrong. A promising answer is to let each do what it does best. Liu and colleagues (2023) proposed LLM+P: the model turns a request in plain language into a PDDL problem, a classical planner solves it, and the model turns the plan back into words. Kambhampati and colleagues (2024) argued for "LLM-Modulo" frameworks, in which a model proposes plans and external checkers critique them, so that the result is guaranteed valid ([[verification]]).

**What is still unknown.**

- How to get correct domain models from messy descriptions or from experience, since a wrong model gives a wrong plan with full confidence.
- How to join the generality of language models with the guarantees of planners, in worlds with uncertainty, other agents and continuous motion ([[agent]], [[hierarchical-planning]]).
- Whether models can learn heuristics that carry over between domains, rather than being solved afresh each time.

?? What does the LLM+P approach propose?
- Replacing planners with language models.
- *Using a language model to translate a request into a planning problem, a classical planner to solve it, and the model to explain the result.
- Training planners on web text.
- Removing the goal from the problem.
>> It keeps the guarantee of a planner while using the model's strength with language.

@@ state-space
say: A state space describes a problem as every situation it could be in, joined by the moves that turn one situation into another, so that solving the problem becomes finding a path.
mixup: A state is not a picture of the whole world. It is only the information needed to decide what can happen next. Put in too little and the machine cannot tell different situations apart; put in too much and the number of states explodes.
real: In 1879 William Johnson and William Story published a proof about the sliding "15 puzzle", a 4 by 4 frame with fifteen tiles and one gap. Counting every arrangement as a state and every slide as a move, they showed that the arrangements fall into two separate groups, and that you can only ever reach those in your own group, exactly half of the 16! possible arrangements. Swapping just two tiles, such as 14 and 15, puts you in the other group, so no sequence of slides can do it. The puzzle became a craze in the early 1880s.

## 1
Imagine a board game drawn as a giant map. Every spot on the map is one possible arrangement of the board, a **situation**. Every road between two spots is one legal move that takes you from one arrangement to the next.

Playing the game is then walking around the map. Solving a puzzle means finding a route from the spot where you start to a spot where you have won.

You can draw this map for almost anything: a sliding puzzle, a maze, a train network, a chess game, even the steps of making a cup of tea. A computer can't see the whole map at once, because it is usually enormous. But it can stand at one spot, see the roads leading out, and explore.

The map of situations and moves is called a **state space**.

?? In the map picture, what does a single road between two spots stand for?
- A whole game.
- *One legal move that changes one situation into another.
- The goal.
- A mistake.
>> Moves are the connections between situations.

## 2
A **state space** has:

- **states**: the possible situations, each with just enough detail to tell it apart from the others,
- an **initial state**: where you start,
- **actions**: for each state, the moves available there,
- a **transition**: the state each action leads to,
- a **goal test**: a check for whether a state is a solution.

Seen as a [[graphs|graph]], states are nodes and actions are arrows. The **rules** of a puzzle or game ([[rules]]) decide which arrows exist. A solution is a path from the start to a goal, and finding it is [[search]]. If actions have costs, the best solution is the cheapest path ([[path-cost]]).

**Why it matters.** Once a problem is written this way, one general method can solve it, whatever the topic. Route planners, game engines and robots search through states and actions.

**What it is not.** The state space is usually not stored in memory. A program writes down the current state, works out the neighbours on demand, and discards them. The map exists only as far as the explorer has walked.

**How to think about it.** The key skill is choosing the state. Include everything that affects what can happen next, and nothing else. In a sliding puzzle, the positions of the tiles are the state; the order in which you made the moves is not. In a delivery problem, the state is where the van is *and* which parcels are delivered: location alone is not enough. This is the Markov idea ([[markov]]): the state should contain all you need to decide the future. State spaces are the ground that [[search]] and [[classical-planning]] walk on, and [[mdp|decision processes]] add probabilities and rewards to the same picture.

?? In a delivery problem, why is "where the van is" not a full state?
- Vans do not matter.
- *Where the van is does not say which parcels are already delivered, and that affects what to do next.
- Because states must be words.
- Because location is always unknown.
>> A state has to hold everything that affects future choices.

## 3
**The water jugs.** You have a 3-litre jug and a 5-litre jug and no markings. Can you measure exactly 4 litres?

**State**: the pair $(a, b)$, the litres in each jug. **Start**: $(0, 0)$. **Goal**: $b = 4$.

**Actions**: fill a jug; empty a jug; pour one into the other until the source is empty or the target is full.

There are at most $4 \times 6 = 24$ states (0 to 3 in one, 0 to 5 in the other). A breadth-first [[search]] over them finds the shortest route:

| Move | State $(a, b)$ |
|---|---|
| start | (0, 0) |
| fill the 5-litre jug | (0, 5) |
| pour into the 3-litre jug | (3, 2) |
| empty the 3-litre jug | (0, 2) |
| pour the 2 litres across | (2, 0) |
| fill the 5-litre jug | (2, 5) |
| pour into the 3-litre jug (only 1 litre fits) | (3, 4) |

Six moves, and the 5-litre jug holds exactly 4.

**How big can it get?** State spaces grow very fast:

| Puzzle | Number of states |
|---|---|
| 8-puzzle (3 by 3 sliding tiles) | 181,440 |
| 15-puzzle (4 by 4) | about $10^{13}$ (10,461,394,944,000) |
| Rubik's cube | about $4.3 \times 10^{19}$ |
| Go, 19 by 19 | about $10^{170}$ legal positions |

The first is trivial for a laptop; the last can never be listed. Methods for big spaces rely on guidance ([[heuristics]]) and on not storing states they don't need.

?? Why are there at most 24 states in the water jug problem?
- There are 24 moves.
- *The 3-litre jug can hold 0 to 3 litres (4 options) and the 5-litre jug 0 to 5 (6 options), so 4 × 6 combinations.
- Each jug can only be full.
- Because the puzzle has 24 rules.
>> The number of states is the number of distinct pairs of fill levels.

## 4
```python
from collections import deque

CAP = (3, 5)

def neighbours(s):
    a, b = s
    yield (CAP[0], b)                      # fill jug a
    yield (a, CAP[1])                      # fill jug b
    yield (0, b)                           # empty jug a
    yield (a, 0)                           # empty jug b
    t = min(a, CAP[1] - b)                 # pour a into b
    yield (a - t, b + t)
    t = min(b, CAP[0] - a)                 # pour b into a
    yield (a + t, b - t)

def solve(goal=4):
    start = (0, 0)
    parent, queue = {start: None}, deque([start])
    while queue:
        s = queue.popleft()
        if s[1] == goal:
            path = []
            while s is not None:
                path.append(s); s = parent[s]
            return path[::-1]
        for n in neighbours(s):
            if n not in parent:
                parent[n] = s
                queue.append(n)

print(solve())     # six moves, ending in (3, 4)
```

**Design choices.**

- **Abstraction**: leave out detail that does not affect the decision. A route planner does not track the colour of the van.
- **Compact, hashable states**: tuples or integers let you test "seen this before?" quickly. Chess programs use 64-bit hash keys (Zobrist hashing) for positions.
- **Generate successors lazily**, as `neighbours` does: the state space is never held whole.
- **Symmetry**: boards that are rotations of each other are really the same state; treating them as one shrinks the space.
- **Reversible and irreversible moves**: if moves can be undone, search must avoid going back and forth. If not (a dropped egg), mistakes are permanent.

**Failure modes.**

- **A state that misses something** gives plans that fail: the machine thinks two different situations are the same.
- **A state that holds too much**, such as a time stamp, makes every state unique, so no repeats are ever detected and the space becomes infinite.
- **Wrong rules**: if the transition function allows an impossible move, the "solution" is wrong. Test it on states where you know the answer.

?? Why does putting a timestamp inside every state usually cause trouble?
- Clocks are inaccurate.
- *Every state becomes unique, so repeated situations are never recognised and the space becomes huge or endless.
- Timestamps cannot be stored.
- It makes states too small.
>> States should capture what matters for the future, not details that never repeat.

## 5
**Origins.** Newell and Simon's work on problem solving in the late 1950s made "problem space" the standard picture of reasoning. Johnson and Story (1879) is one of the first proofs about the structure of a state space. Classical AI textbooks organise nearly all of problem solving around it.

**When the rules are not given.** Schrittwieser and colleagues (2020) built MuZero, which plays Go, chess, shogi and Atari games without being told the rules. It learns its own compact states and transitions, trained only to predict what matters for planning: the reward, the best move and the value. The "states" it uses are not board positions at all. Earlier, Ha and Schmidhuber (2018) trained "world models" that learn to compress what an agent sees into a small state and predict its future ([[world-models]]). Li and colleagues (2023) found that a language model trained only on lists of Othello moves had built an internal picture of the board, which suggests that a state space can emerge inside a network.

**Language-model agents.** An agent built on a language model writes its state as text: a conversation, a web page, a file listing. Tracking the state over many steps is a weak spot. Shojaee and colleagues (2025) reported that reasoning models' accuracy on puzzles such as the Tower of Hanoi collapsed beyond a certain size, although other researchers argued that limits on output length explained part of this. Either way, the question of how to hold and update a faithful state remains central ([[agent]], [[memory]]).

**What is still unknown.**

- How to learn good states automatically: compact, and containing exactly what is needed.
- How to plan in learned state spaces whose transitions are sometimes wrong, and to know when to trust them.
- How agents can keep an accurate picture of a changing world over thousands of steps.

?? What is unusual about the states MuZero uses?
- They are always chess positions.
- *It learns its own states, trained only to predict what matters for planning, without being given the rules.
- It does not use states.
- They are written by hand.
>> The model discovers a useful internal state space instead of being handed one.

@@ facts
say: A knowledge base stores facts as precise statements, and a reasoner can combine them with rules to reach new facts that were never written down.
mixup: A knowledge base is not just a database of rows. It is meant to be reasoned over: it contains rules as well as facts, so it can answer questions whose answers are not stored, and it forces you to say what happens with facts that are missing (unknown, or false?).
real: In 1984 Douglas Lenat began the Cyc project, an attempt to write down the everyday common sense that people take for granted, such as "things fall when dropped" and "a person cannot be in two places at once", as facts and rules in logic that a machine could use. Teams of people entered statements by hand for decades, building a large store that reasoned over millions of assertions. It showed both how powerful and how slow hand-built knowledge is.

## 1
Suppose you write on cards: "Ana is Ben's mother." "Ben is Cara's father." Then someone asks, "Is Ana Cara's grandmother?" No card says so. But you can work it out: Ana is the mother of Ben, Ben is the father of Cara, so Ana is Cara's grandmother.

You just did what a **knowledge base** is for. It stores facts, small true statements, and uses a few general rules to join them up and produce facts nobody wrote.

The power is that you write each fact once. You don't need a card for every grandparent in the family. You write the parent facts and one rule about what "grandparent" means, and the machine does the rest.

?? Why is it useful that a knowledge base can work out new facts?
- It makes the cards smaller.
- *You store each basic fact once, and many more answers follow from the rules.
- It never makes mistakes.
- It can replace people.
>> Facts plus rules give far more answers than the facts alone.

## 2
A **knowledge base** is a collection of statements that the system treats as true, in a form it can reason with ([[logic]]).

- **Facts**: specific statements, such as `parent(ana, ben)` or "Paris is the capital of France". Often stored as **triples**: subject, relation, object.
- **Rules**: general statements that produce new facts, such as "if X is a parent of Y and Y is a parent of Z, then X is a grandparent of Z" ([[rules]]).
- **An inference method** that applies the rules ([[chaining]], [[theorem-proving]]).

**Closed or open?** What should the system conclude about something that is not stated? Under the **closed-world assumption**, anything not known to be true is false: sensible for a company's customer list. Under the **open-world assumption**, it is simply unknown: sensible for the real world, where no list is complete. The choice changes the answers.

**Where you meet it.** Search engines and assistants that answer from stores of facts, product catalogues, medical and legal rule systems, and rule engines in banks ([[knowledge-graphs]], [[rule-engines]]).

**What it is not.** It is not a pile of documents, and it is not a language model: a knowledge base is exact and checkable, but only knows what someone put in.

**How to think about it.** A knowledge base separates what is known from how to use it. This makes it easy to inspect and to correct: change one fact and every answer that depends on it changes. The cost is the labour of writing it, and keeping it true ([[knowledge-engineering]]). It grows from [[logic]], is organised with [[categories]] and [[ontologies]], and today sits alongside language models as a source of facts to check against ([[rag]]).

?? What is the open-world assumption?
- Everything unknown is false.
- *Something that is not stated is simply unknown, not false.
- Anyone may edit the facts.
- The knowledge base has no rules.
>> A missing fact is treated as not known rather than as a "no".

## 3
**Deriving facts by hand.** Facts:

- parent(alice, bob)
- parent(bob, carol)
- parent(bob, dan)

Rule: grandparent(X, Z) if parent(X, Y) and parent(Y, Z).

**Forward reasoning.** Try every pair of facts that fit the rule. The first fact says Alice is Bob's parent. Bob is the parent in the second and third facts, so Y = Bob matches. Two new facts follow:

- grandparent(alice, carol)
- grandparent(alice, dan)

No other pair fits, so those are all.

**Asking a question (backward reasoning).** "Who are Alice's grandchildren?" Look for grandparent(alice, Z). The rule turns this into two smaller questions: parent(alice, Y) gives Y = bob, then parent(bob, Z) gives Z = carol or dan.

**Closed or open world.** Ask "Is Carol a parent of anyone?" Nothing in the facts says so. A closed-world system answers **no**. An open-world system answers **unknown**, since Carol might have children nobody has recorded. Same facts, different answer; you must decide which is right for your problem.

**Counting the saving.** A family tree of 1,000 people with two parent facts each needs about 2,000 facts. Writing out all grandparent, sibling and cousin relations by hand would take many times more, and each would have to be updated when someone is added.

?? In the example, why is "is Carol a parent?" answered differently in open and closed worlds?
- The facts differ.
- *Closed-world treats missing facts as false; open-world treats them as unknown.
- Closed-world cannot answer questions.
- Open-world has no rules.
>> The assumption about missing information decides whether silence means "no" or "don't know".

## 4
```python
facts = {("parent", "alice", "bob"), ("parent", "bob", "carol"), ("parent", "bob", "dan")}

def apply_rules(facts):
    new = set()
    for (_, x, y) in [f for f in facts if f[0] == "parent"]:
        for (_, y2, z) in [f for f in facts if f[0] == "parent"]:
            if y == y2:
                new.add(("grandparent", x, z))
    return new

derived = apply_rules(facts)
while not derived <= facts:               # repeat until nothing new appears
    facts |= derived
    derived = apply_rules(facts)
print(sorted(f for f in facts if f[0] == "grandparent"))
```

The same knowledge in Prolog, a language built for this:

```
parent(alice, bob).  parent(bob, carol).  parent(bob, dan).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).
?- grandparent(alice, Who).
```

**Tools.**

| Tool | Style | Use |
|---|---|---|
| Prolog (SWI-Prolog) | facts and rules, backward reasoning | prototypes, logic puzzles |
| Datalog engines (such as Soufflé) | facts and rules without function symbols, fast | program analysis, large rule sets |
| RDF triple stores with SPARQL | open-world triples | linked data, Wikidata |
| Graph databases ([[graph-db]]) | property graphs | relationships at scale |
| Rule engines ([[rule-engines]]) | if-then rules over records | business logic |

**Design points.**

- **Provenance and time**: record where each fact came from and when it was true. "The CEO is X" has an expiry date.
- **Consistency checks**: detect contradictions (a person who is their own ancestor).
- **Termination**: rules with function symbols can generate endless facts; Datalog avoids this by design.
- **Debugging**: ask the system to explain a conclusion (show the facts and rules used). A wrong answer is almost always a wrong or missing fact, or a rule that is too general.

?? Why do good knowledge bases record where each fact came from?
- To make the file larger.
- *So wrong or out-of-date facts can be found and corrected, and conclusions can be explained.
- Because the rules demand it.
- To hide the facts.
>> Provenance makes facts checkable and updatable.

## 5
**History.** Expert systems of the 1970s and 1980s kept their knowledge in rule bases ([[expert-systems]]). Lenat's Cyc (from 1984) was the most ambitious hand-built common-sense base; Lenat and Marcus (2023) argued that language models could gain trustworthiness by being checked against such explicit knowledge. Wikidata, launched in 2012, is a different model: a shared knowledge base edited by thousands of people and programs, used by many websites and assistants.

**Language models as knowledge bases.** Petroni and colleagues (2019) showed that a pretrained language model could answer fill-in-the-blank factual questions such as "Dante was born in ___", and asked whether models can serve as knowledge bases. Knowledge in a model is easy to ask and hard to inspect or fix. Berglund and colleagues (2023) found the "reversal curse": a model taught "A is B" often fails to answer "who is B?" with A, which a knowledge base would handle trivially. Meng and colleagues (2022) proposed ROME, a way to locate and edit a single fact inside a model's weights, with open questions about how well edits generalise.

**Hybrids.** Systems increasingly keep facts in a store and let the model read from it ([[rag]], [[graph-rag]]). This brings back exactness, updates and provenance, at the cost of building and maintaining the store.

**What is still unknown.**

- How to know what a language model really "knows", and whether it can be queried as reliably as a knowledge base.
- How to keep large fact stores correct as the world changes, without armies of editors.
- How to combine exact rules with fuzzy, probabilistic knowledge in one system.

?? What did Berglund and colleagues (2023) call the "reversal curse"?
- Models forget everything over time.
- *A model trained on "A is B" often cannot answer the reverse question about B.
- Models cannot be edited.
- Knowledge bases lose their rules.
>> A knowledge base gives you the reverse for free; a language model's knowledge is stored in a direction.

