@@ groups
say: A group is a set of actions that can be combined and undone, such as the turns and flips of a square, and group theory studies what all such sets share.
mixup: A group is not a crowd of things, and it does not need numbers. What matters is the rule for combining two members, and in many groups the order of combining matters: flipping then turning is not the same as turning then flipping.
real: Evariste Galois, in work from about 1830 and published only after his death in 1832, used groups of rearrangements of the roots of a polynomial to explain why the general equation of degree five cannot be solved with a formula built from roots. Abel and Ruffini had earlier proved the same impossibility by other routes. Galois's method gave a reason, and it started group theory.

## 1
Take a square piece of card and mark its corners 1, 2, 3, 4. Close your eyes while a friend turns it a quarter turn, or flips it over, and then puts it back in its outline. Open your eyes. The square looks exactly as before, but the marks have moved.

Each such move is an action that leaves the square looking the same. There are exactly eight of them: four turns (counting "do nothing" as a turn of zero) and four flips. You can do one move and then another, and the result is always another of the eight. You can always undo a move by doing its opposite. And doing nothing counts as a move.

Now compare with something that seems far away: adding whole numbers, including negatives. You can combine any two, the result is another whole number, you can undo adding 5 by adding minus 5, and adding 0 does nothing. The turns of a square and the whole numbers share a hidden shape: things you can combine, undo and leave alone.

Mathematicians call any collection with that shape a **group** (see [[sets-basics]] for what a collection is). One theory then covers clocks, crystals, puzzles and secret codes.

?? What do turning a square and adding whole numbers have in common?
- Both always give the same answer whichever order you do things in.
- *In both, you can combine two moves to get another, undo any move, and there is a do-nothing move.
- Both involve only the numbers 1 to 4.
- Both are about shapes with four sides.
>> The shared structure is combining, undoing and doing nothing, which is exactly what a group is.

## 2
A **group** is a set $G$ with a way of combining two members, written $a \cdot b$, such that four things hold.

- **Closure**: combining two members gives a member.
- **Associativity**: $(a \cdot b) \cdot c = a \cdot (b \cdot c)$, so a long chain needs no brackets.
- **Identity**: there is a member $e$ that changes nothing, $e \cdot a = a \cdot e = a$.
- **Inverses**: every $a$ has a partner $a^{-1}$ with $a \cdot a^{-1} = a^{-1} \cdot a = e$.

Nothing says that $a \cdot b = b \cdot a$. When that also holds the group is called **abelian**, after Niels Henrik Abel. The whole numbers under addition are abelian. The turns and flips of a square are not.

**Why it matters.** Groups are the standard language of symmetry. Crystallographers sort crystals by their symmetry groups. Chemists use them to predict which vibrations of a molecule can be seen in a spectrum. Physicists find that the symmetries of the laws of nature form groups, and [[symmetry-conservation]] explains how each continuous symmetry brings a conserved quantity such as energy. The Rubik's cube is a group, and so are the points on the curves used in much of modern [[crypto]].

**What it is not.** A group is not a number system with all four arithmetic operations. It has one way of combining. Adding a second operation, with its own rules, leads to [[rings-fields]].

**How to think about it.** An expert thinks of a group as "a bundle of reversible moves", and mostly cares about the pattern of how the moves combine, not what they are made of. Two very different-looking collections can have the identical pattern, in which case they are the same group in disguise. Group members are often [[function|functions]] that can be undone, and [[matrix|matrices]] give many groups a concrete form that a computer can multiply. The next step is to let a group act on some other space, which is the subject of [[group-actions]].

?? Which of these is NOT required of a group?
- Every member has an inverse.
- There is a do-nothing member.
- *Combining any two members in either order gives the same result.
- Combining two members gives a member of the same set.
>> Order-independence holds only in abelian groups; many important groups, such as the symmetries of a square, are not abelian.

## 3
**The eight symmetries of a square, by hand.** Put the corners at positions 0 (top left), 1 (top right), 2 (bottom right) and 3 (bottom left), going round clockwise. Two moves are enough to build all eight.

- $r$: a quarter turn clockwise. The corner at position $i$ moves to position $i+1$, and position 3 wraps round to 0.
- $s$: a flip about the vertical line through the middle. It swaps positions 0 and 1, and swaps positions 2 and 3.

Doing $r$ four times returns every corner, so $r^4 = e$. Doing $s$ twice also returns every corner, so $s^2 = e$, and $s$ is its own inverse. The eight moves are $e, r, r^2, r^3$ and $s, rs, r^2 s, r^3 s$.

**Does the order matter?** Track where each position goes.

| Start position | $s$ first, then $r$ | $r$ first, then $s$ |
|---|---|---|
| 0 | 0 to 1 to 2 | 0 to 1 to 0 |
| 1 | 1 to 0 to 1 | 1 to 2 to 3 |
| 2 | 2 to 3 to 0 | 2 to 3 to 2 |
| 3 | 3 to 2 to 3 | 3 to 0 to 1 |

"$s$ then $r$" sends the positions (0,1,2,3) to (2,1,0,3): it leaves positions 1 and 3 alone and swaps 0 with 2, a flip along one diagonal. "$r$ then $s$" sends them to (0,3,2,1): it leaves 0 and 2 alone, a flip along the other diagonal. These are different moves, so this group is **not abelian**. It is called the dihedral group of order 8, written $D_4$.

**Compare with clock arithmetic.** The whole numbers modulo 4 (see [[modular-arithmetic]]) under addition have four members, 0, 1, 2, 3, and 1 + 3 = 0. They match the four turns of the square: "turn $k$ times" is the same as "add $k$". This is the same group pattern as $\{e, r, r^2, r^3\}$, and here order never matters.

**A sanity check with a count.** In any finite group, the number of members of a subgroup divides the number in the whole group (Lagrange's theorem). The four turns form a subgroup of size 4, and 4 divides 8. A group of order 8 could not contain a subgroup of size 3, and indeed no combination of these moves has the pattern "do it three times to get back".

?? In the square's symmetry group, what happens if you do a flip and then a quarter turn, versus a quarter turn and then the flip?
- The same move results, because every group is abelian.
- *Two different moves result, so the group is not abelian.
- Both give the do-nothing move.
- It depends on how large the square is.
>> One order gives a flip along one diagonal and the other order gives a flip along the other diagonal.

## 4
**Under the hood (specialist).**

**Key definitions and theorems.** Two groups $G$ and $H$ are **isomorphic** if there is a one-to-one pairing between their members that respects combining: $\phi(a \cdot b) = \phi(a)\cdot\phi(b)$. A **subgroup** is a subset that is itself a group. A **homomorphism** is a map that respects combining but need not be one-to-one; its kernel (members sent to the identity) is a **normal subgroup**, and one can divide a group by a normal subgroup to get a **quotient group**.

- **Lagrange's theorem.** If $G$ is finite and $H$ is a subgroup, then $|H|$ divides $|G|$.
- **Cayley's theorem.** Every group is isomorphic to a group of permutations, so in a sense permutation groups tell the whole story.
- **Classification of finite simple groups.** Simple groups (no proper normal subgroups) are the building blocks of finite groups. Every finite simple group is one of: a cyclic group of prime order, an alternating group $A_n$ with $n \ge 5$, a group of Lie type, or one of 26 sporadic groups. The largest sporadic group, the Monster, has about $8 \times 10^{53}$ members. The proof runs to many thousands of pages by many authors, was announced as complete in the early 1980s, and had gaps that took until the early 2000s to be treated as closed. A second-generation proof is still being written.
- **Solvability.** A polynomial equation can be solved by radicals exactly when its Galois group is a solvable group. The group of all rearrangements of five objects has a non-solvable part, which is why the general degree-5 equation has no such formula.

**A large example.** The Rubik's cube group has $8! \cdot 3^7 \cdot 12! \cdot 2^{11} / 2 = 43{,}252{,}003{,}274{,}489{,}856{,}000$ members. The factors count the placements of the 8 corners and 12 edges and the twists of each (the last corner twist and the last edge flip are forced by the others, which gives $3^7$ and $2^{11}$), and the division by 2 enforces a parity link between corners and edges that a legal move can never break. In 2010, Rokicki, Kociemba, Davidson and Dethridge showed with computer search that every position can be solved in at most 20 moves (counting each face turn, including half turns, as one move), a bound now called "God's number".

**Representations.** A representation turns a group into matrices, so that combining members becomes matrix multiplication. Studying all the ways a group can act linearly (representation theory) is how groups enter quantum mechanics and chemistry: the possible states of a system are sorted by how the symmetry group acts on them.

**Limits of the theory.** Many natural questions about groups given by rules (generators and relations) cannot be answered by any algorithm. The word problem, whether a given string of moves equals the identity, is undecidable for some finitely presented groups (Novikov 1955, Boone 1959), which ties groups to [[computability]].

**Where AI meets it.** The main link is [[group-actions]]: if the data has a symmetry group, such as shifts of an image or rotations of a molecule, a network can be built so that its layers respect it. A [[convolution]] layer is exactly the layer that respects shifts. Cohen and Welling (2016) generalised this to rotations and flips, and the programme of building networks around symmetry groups is often called geometric deep learning. The analogy is looser when the symmetry is only approximate, which is the usual case for real photographs. A second link is [[crypto]]: elliptic-curve schemes compute in groups where multiplying is easy but undoing it is believed to be hard.

?? Why can the general equation of degree five not be solved by a formula using roots?
- Because no equation of degree five has solutions.
- *Because the group of rearrangements of five roots is not solvable, and a formula by radicals would require it to be.
- Because the formula would need infinitely many symbols.
- Because computers have not yet found the formula.
>> Galois showed that solvability by radicals matches solvability of the Galois group, and the group for the general quintic fails.

## 5
**The frontier.**

**The classification, finished?** The classification of finite simple groups is accepted as a theorem, but its proof is spread over hundreds of papers. Gorenstein, Lyons and Solomon have worked since the 1990s on a shorter "second-generation" proof, published in a long series of volumes. Making the whole argument checkable end to end, perhaps with [[proof-assistants]], is a hope rather than a fact.

**Counting groups.** For orders that are powers of a prime, there are enormous numbers of groups. Besche, Eick and O'Brien (around 2001) classified all groups of order up to 2000. There are roughly 50 billion of them, and about 99 per cent have order 1024, which alone has nearly 49.5 billion. A full understanding of what such groups look like is out of reach.

**Infinite and geometric groups.** Gromov (1981) showed that finitely generated groups whose number of reachable words grows only polynomially are, up to a finite-index subgroup, nilpotent. Much of modern group theory studies infinite groups through the shapes they make when drawn as networks of moves. Open questions remain, such as whether every group in a broad class (hyperbolic groups) can be represented by matrices.

**Groups and learning.** Bronstein, Bruna, Cohen and Velickovic (2021) set out geometric deep learning as a systematic way to design networks from symmetry groups, covering grids, graphs and surfaces. The open questions are practical: when does building symmetry in beat learning it from data with [[augmentation]]; what to do when the real-world symmetry is approximate or unknown; and how to find the right group automatically.

**What is still unknown.** Whether the full classification can be verified by machine, what a good theory of approximate symmetry looks like, and how to choose a group for data that does not come with one.

?? What does the classification of finite simple groups tell us?
- Every finite group is abelian.
- *Every finite simple group falls into a few known families or is one of a short list of sporadic cases.
- Only five finite groups exist.
- Every infinite group is simple.
>> The theorem sorts the building blocks of finite groups into cyclic, alternating, Lie-type and 26 sporadic groups.

@@ group-actions
say: A group acts on a space when each of its moves rearranges the space, and a rule is equivariant if moving the input and then applying it gives the same as applying it and then moving the result.
mixup: Equivariant is not the same as invariant. An invariant rule ignores the move altogether, so a cat detector should say "cat" however the photo is shifted, while an equivariant rule gives an answer that moves with the input, so a map of where the edges are should shift along with the photo.
real: In 1918, Emmy Noether proved that every continuous symmetry of a physical system's laws brings a conserved quantity: symmetry under shifts in time gives conservation of energy, and symmetry under shifts in space gives conservation of momentum. The result is still taught as one of the main tools of theoretical physics.

## 1
You have a photo of a cat in the top left of the picture. Slide the cat to the bottom right. You would never say it had turned into a dog. The cat is still a cat, and its ears are still where they were on the cat, just in a new place.

That is a symmetry: a change that leaves what matters alone. Now picture a program that finds the edges in a picture. If you slide the picture along, a sensible edge finder should give you the same edge map, slid along by the same amount. If it gave you a completely different map, you would say it had not understood the picture.

Two ideas hide here. A **group action** is a family of moves that rearrange a space, such as all the ways to slide a picture. A rule is **equivariant** if sliding the input and then applying the rule gives the same as applying the rule and then sliding the result. A rule is **invariant** if sliding does not change its answer at all, as with "is there a cat in this photo?".

Can a model know this without being shown a million shifted cats? Yes, if its design builds the symmetry in.

?? A good cat detector says "cat" however the photo is shifted. What is that property called?
- Equivariance
- *Invariance
- Associativity
- Inversion
>> Invariant means the output does not change when the input is moved; equivariant means the output moves along with the input.

## 2
Let $G$ be a [[groups|group]] and $X$ a set (a space of images, positions, states). A **group action** assigns to each $g$ in $G$ a rearrangement $x \mapsto g\cdot x$ of $X$, so that doing nothing changes nothing ($e \cdot x = x$) and doing $g$ then $h$ is the same as doing the single move $hg$.

A [[function]] $f$ from $X$ to $Y$, where $G$ acts on both, is:

- **Equivariant** if $f(g \cdot x) = g \cdot f(x)$ for every $g$ and $x$.
- **Invariant** if $f(g \cdot x) = f(x)$. This is the special case where $G$ acts on $Y$ by doing nothing.

**Why it matters.** Symmetry tells you what cannot matter. In physics, the laws do not depend on where or when you run an experiment, and [[symmetry-conservation]] shows that each such symmetry gives a conserved quantity. In image software, a shifted picture should give a shifted result, so the cheapest way to handle photos is to reuse one small detector at every position. That sharing is a [[convolution]], and it is the equivariant layer for the group of shifts.

**What it is not.** Equivariance is not a guarantee of accuracy. It only forces a certain consistency. A rule can be perfectly equivariant and still be useless, such as one that outputs a blank image every time.

**How to think about it.** An expert sees equivariance as a commuting diagram: whichever route you take, move then compute, or compute then move, you arrive at the same place. This builds on [[groups]] by giving the group something to do. It connects to the learning of data by [[augmentation]]: instead of showing a model many shifted copies and hoping it learns the pattern, you can design the model so that the pattern is true by construction.

?? A function maps a photo to a map of where its edges are. If you shift the photo, a good edge detector's map should...
- stay exactly the same.
- *shift by the same amount.
- turn upside down.
- become blank.
>> The detector is equivariant to shifts: the output moves along with the input.

## 3
**A hand-checkable equivariance.** Take a row of five numbers placed around a circle, so that moving off one end wraps round to the other (this keeps the shifts a proper group, of order 5). The signal is $x = (1, 2, 0, 0, 3)$.

Our rule $f$ slides a small window over the row and computes $\text{out}_i = x_i - x_{i+1} + 2x_{i+2}$, where positions wrap round. This is a [[convolution]] in the sense used in networks (strictly a correlation, with the window not flipped).

Compute $f(x)$:

| $i$ | $x_i - x_{i+1} + 2x_{i+2}$ | result |
|---|---|---|
| 0 | $1 - 2 + 2(0)$ | -1 |
| 1 | $2 - 0 + 2(0)$ | 2 |
| 2 | $0 - 0 + 2(3)$ | 6 |
| 3 | $0 - 3 + 2(1)$ | -1 |
| 4 | $3 - 1 + 2(2)$ | 6 |

So $f(x) = (-1, 2, 6, -1, 6)$.

**Move first.** Shift the input one place right, which gives $x' = (3, 1, 2, 0, 0)$. Applying $f$:

- $i=0$: $3 - 1 + 2(2) = 6$
- $i=1$: $1 - 2 + 2(0) = -1$
- $i=2$: $2 - 0 + 2(0) = 2$
- $i=3$: $0 - 0 + 2(3) = 6$
- $i=4$: $0 - 3 + 2(1) = -1$

So $f(x') = (6, -1, 2, 6, -1)$.

**Compute first.** Shift $f(x) = (-1, 2, 6, -1, 6)$ one place right: $(6, -1, 2, 6, -1)$.

Both routes give $(6, -1, 2, 6, -1)$. The rule is equivariant to shifts. Doing it with any other shift, the same would hold, because every output uses the same window.

**An invariant built from it.** Add up all five outputs: $-1 + 2 + 6 - 1 + 6 = 12$, in both routes. Summing (or taking the maximum) over positions removes the position and gives an invariant. That is how a network goes from "where are the features" to "is there a cat anywhere".

**A rule that fails.** Let $g(x)_i = i \cdot x_i$, which multiplies by the position number. Shift $x$ and the output no longer simply shifts, because the weight depends on where you are. It is not equivariant.

?? Why is summing all five outputs of the shift-equivariant rule an invariant?
- Because the sum is always zero.
- *Shifting the input only reorders the outputs, and a sum does not depend on the order.
- Because summing removes the window.
- Because the rule has no weights.
>> Equivariance means the outputs just move around; summing over positions forgets where they are.

## 4
**Under the hood (specialist).**

**Definitions.** A group $G$ acts on a set $X$ if there is a map $G \times X \to X$ with $e\cdot x = x$ and $(gh)\cdot x = g\cdot(h\cdot x)$. The **orbit** of $x$ is $\{g\cdot x\}$, the set of all places moving $x$ can reach; the **stabiliser** of $x$ is the subgroup of $g$ that leave it fixed. The **orbit-stabiliser theorem** says that for finite $G$, $|G| = |\text{orbit}(x)| \cdot |\text{stabiliser}(x)|$.

**Representations.** For a vector space, a linear action is a representation $\rho: G \to GL(V)$. A linear map $f$ from $V$ to $W$ is equivariant when $f\,\rho_V(g) = \rho_W(g)\,f$ for all $g$. **Schur's lemma** constrains such maps strongly: over the complex numbers, an equivariant linear map between two irreducible representations is either zero or an isomorphism, and from one irreducible representation to itself it is a scalar multiple of the identity. This is why equivariant layers can be classified exactly.

**A key theorem for networks.** For the group of shifts on a grid (or on the integers), a linear map is shift-equivariant if and only if it is a convolution (Kondor and Trivedi, 2018 treat the general form for compact groups: a linear map between feature fields on homogeneous spaces is equivariant exactly when it is a group convolution). Weight sharing is not a trick: it is forced by the symmetry.

**Typical designs.**

| Symmetry | Approach | Example |
|---|---|---|
| Shifts of a grid | Convolution | Image [[cnn-architectures|CNNs]] |
| Rotations and flips of the plane | Group convolution (Cohen and Welling, 2016) | Medical image analysis |
| Permutations of a set | Sum or mean over members, shared per-member function | Deep Sets (Zaheer and colleagues, 2017) |
| Rotations and shifts in 3D | Tensor-field layers built from spherical harmonics | Molecules and proteins |

**Failure modes.** Real symmetries are often only approximate: a photo of a sign is not the same as the sign rotated by 180 degrees, because "6" and "9" differ. Strict rotation equivariance harms accuracy then. Pooling and image borders also break exact shift equivariance, since the grid is finite and strided pooling only respects shifts that are multiples of the stride. Practitioners test equivariance directly: transform the input, run the model, transform the output, and compare with a tolerance.

```python
import torch
def check_equivariance(f, x, shift):
    a = f(torch.roll(x, shifts=shift, dims=-1))   # move, then compute
    b = torch.roll(f(x), shifts=shift, dims=-1)   # compute, then move
    return (a - b).abs().max().item()
```

For a circular convolution with no pooling, this returns zero up to rounding error.

**Where AI meets it.** The link is real and specific: [[convolution]] layers are the shift-equivariant layer, and their huge success on images is the standard example of a symmetry paying off. The same recipe, applied to rotations, permutations and 3D motions, produces networks for molecules, point clouds and graphs. It also gives a principled alternative to [[augmentation]], though augmentation is simpler and often wins in practice. The analogy with physics is looser: in physics the symmetry is a property of nature, while in a model it is a design choice that might not match the data.

?? What does Schur's lemma tell designers of equivariant layers?
- That every layer must be a convolution.
- *That equivariant linear maps between irreducible pieces are very restricted, so the allowed layers can be listed exactly.
- That symmetry can never help learning.
- That approximate symmetry is the same as exact symmetry.
>> The lemma pins down which linear maps commute with the group action, which is how designs for each symmetry are derived.

## 5
**The frontier.**

**Landmark works.** Cohen and Welling (2016) introduced group-equivariant convolutional networks, showing gains on rotated-image benchmarks with fewer parameters. Zaheer and colleagues (2017) characterised permutation-invariant functions on sets and gave a network design for them. Bronstein, Bruna, Cohen and Velickovic (2021) gathered these into a single framework, "geometric deep learning", based on symmetry groups and the shapes of data.

**Open questions inside the field.**

- *When does it help?* Building symmetry in reduces what must be learned, but with huge data and flexible models, learned approximate symmetry can match or beat designed symmetry. Where the balance lies, and how it changes with data size, is open.
- *Approximate and broken symmetry.* Real data has symmetries that hold roughly, or only for part of the data. Methods that let a model relax an exact symmetry are active.
- *Unknown symmetry.* Can a model discover which group fits the data, rather than being handed one? Some work learns the symmetry from examples, with mixed results.
- *Cost.* Many exact equivariant layers are slow or memory-hungry, especially in 3D, and large unstructured models have often won on speed even when built without symmetry.

**Open questions in the physics link.** Noether's theorem is exact for continuous symmetries of a system's action, but how to use it for learned physical models, so that a learned simulator conserves energy by construction, is an active theme. Some designs enforce this and others only encourage it.

**What is still unknown.** Whether symmetry should be built in or learned as scale grows, how to handle symmetries that are approximate, and how to find the right group for a new kind of data.

?? Which statement best matches the open debate about equivariant networks?
- Equivariance has been proved never to help.
- *It is unclear when building a symmetry in beats learning it from data, especially at large scale.
- All real data has exact symmetry.
- Group theory cannot describe shifts.
>> Designed symmetry cuts what must be learned, but large flexible models can learn approximate symmetry, and where the balance sits is still being studied.

@@ rings-fields
say: A ring is a set where you can add, subtract and multiply, and a field also lets you divide by anything except zero, with the whole numbers modulo a prime giving small finite fields.
mixup: A system where you can multiply is not automatically one where you can divide. The whole numbers are a ring but not a field, because there is no whole number that is 1 divided by 2, and a number system modulo 6 even has non-zero numbers that multiply to zero.
real: The AES encryption standard, standardised in 2001 after an open competition won by the Belgian design Rijndael (Daemen and Rijmen), treats each byte as a member of a field with exactly 256 members. Much of the world's encrypted traffic is therefore arithmetic in a small finite field.

## 1
On a clock face with seven hours, numbered 0 to 6, you can add: 5 hours after 4 is 2, because you wrap round. You can multiply: 3 times 4 is 12, which lands on 5. You can undo adding. And, surprisingly, you can also divide: every hour except 0 has a partner that multiplies with it to give 1. The partner of 3 is 5, because 3 times 5 is 15, which wraps to 1.

Try it with a clock of six hours and something odd happens. 2 times 3 is 6, which lands on 0. Two non-zero numbers multiply to nothing. Dividing is broken, because if you could divide by 2 you could cancel it from $2 \times 3 = 2 \times 0$ and conclude that 3 is 0.

So number systems come in grades. One where you can add, subtract and multiply is a **ring**. One where you can also divide by everything except zero is a **field**. The seven-hour clock is a field with only seven numbers. The six-hour clock is only a ring.

?? On a clock with 6 hours, what is 2 times 3?
- 5
- 6, as the clock has an hour marked 6
- *0, because 6 wraps round to 0
- 1
>> The product 6 is one full circuit of the clock, which lands back on 0.

## 2
A **ring** is a set with addition and multiplication where:

- Under addition it is an abelian [[groups|group]]: you can add, there is a 0, and every member has a negative, so you can subtract.
- Multiplication is associative, and has a 1 (in the usual definition).
- Multiplication spreads over addition: $a(b+c) = ab + ac$.

A **field** is a ring where multiplication is commutative and every member except 0 has a multiplicative inverse. The rational numbers, the real numbers and the complex numbers are fields. The whole numbers are a ring but not a field.

The idea is a short staircase: a group has one operation, a ring has two with limits, a field has two that behave as the ordinary arithmetic you know. See [[groups]] for the first step.

**Finite fields.** The whole numbers modulo $n$ form a ring for every $n$. They form a field exactly when $n$ is prime (see [[modular-arithmetic]] and [[primes]]). So there is a field with 2 members, with 3, with 5, with 7, and so on. There are also finite fields with $p^k$ members for a prime $p$, and no others: you cannot have a finite field with 6 members.

**Why it matters.** Error-correcting codes, in everything from compact discs to QR codes and deep-space probes, do arithmetic in finite fields. Computer algebra systems use them to speed up factoring and solving. And [[crypto]] uses them throughout, because arithmetic in a finite field is exact (nothing rounds off) and the numbers never grow beyond a fixed size. A [[vector-spaces|vector space]] also needs a field to supply its scalars.

**How to think about it.** An expert asks of a new number system: what can I do in it? If you can divide, you can solve linear equations as in school, and the whole of linear algebra works. If you cannot, expect surprises.

?? Which of these is a field?
- The whole numbers under ordinary addition and multiplication.
- *The whole numbers modulo 7.
- The whole numbers modulo 6.
- The even whole numbers.
>> Modulo a prime every non-zero number has a multiplicative inverse; modulo 6 the numbers 2 and 3 multiply to zero.

## 3
**Modulo 7, by hand.** Work with the numbers 0 to 6, and after every sum or product, replace the answer by its remainder on division by 7.

Examples: $5 + 4 = 9 \to 2$. $3 \times 4 = 12 \to 5$. $2 - 6 = -4 \to 3$.

**Finding every inverse.** For each non-zero $a$ look for $b$ with $ab \equiv 1$.

| $a$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $a^{-1}$ | 1 | 4 | 5 | 2 | 3 | 6 |

Check: $2 \times 4 = 8 \to 1$; $3 \times 5 = 15 \to 1$; $6 \times 6 = 36 \to 1$ (since $36 = 35 + 1$). Every non-zero number has an inverse, so it is a field.

**Division.** "What is $3 \div 5$?" means $3 \times 5^{-1} = 3 \times 3 = 9 \to 2$. Check: $2 \times 5 = 10 \to 3$. ✓.

**A shortcut.** Fermat's little theorem says that for a prime $p$ and $a$ not divisible by $p$, $a^{p-1} \equiv 1 \pmod p$. So $a^{-1} = a^{p-2}$. Check: $3^5 = 243 = 34 \times 7 + 5$, giving 5, the inverse of 3 in the table.

**Modulo 6, where it fails.** Here $2 \times 3 = 6 \to 0$. The numbers 2 and 3 are called **zero divisors**. The number 2 has no inverse, since $2 \times b$ is always even and so never one more than a multiple of 6. So $\mathbb{Z}/6$ is a ring but not a field.

**A field with four members.** There is no field of four numbers made by taking remainders mod 4 (2 times 2 is 0). Instead, take the pairs $0, 1, a, a+1$ where coefficients add modulo 2, and use the rule $a^2 = a + 1$. Then $a \cdot (a+1) = a^2 + a = (a+1) + a = 2a + 1 = 1$, since $2a = 0$. So $a$ and $a+1$ are inverses, and every non-zero member has an inverse. This is the field with $2^2$ members.

?? In the field of integers modulo 7, what is the inverse of 3?
- 2
- 4
- *5
- 6
>> $3 \times 5 = 15$, which leaves remainder 1 on division by 7.

## 4
**Under the hood (specialist).**

**Structure.** In a ring $R$, an **ideal** is a subset closed under addition and under multiplication by any member of $R$; it plays the role that a normal subgroup plays for groups, and quotienting by an ideal gives a new ring. $\mathbb{Z}/n$ is the whole numbers divided by the ideal generated by $n$. A ring is an **integral domain** if it has no zero divisors. Every finite integral domain is a field.

**Classification of finite fields (Galois, 1830s; Moore 1893).** A finite field has $p^k$ elements for a prime $p$ (its **characteristic**) and positive integer $k$, and for each such number there is exactly one finite field up to isomorphism, written $\mathbb{F}_{p^k}$ or $GF(p^k)$. It is built as polynomials over $\mathbb{F}_p$ modulo an irreducible polynomial of degree $k$. The multiplicative group of non-zero members is cyclic, so some element (a primitive element) has every non-zero member as a power. This is what makes discrete logarithms in finite fields a source of hard problems.

**The field of AES.** Bytes are members of $\mathbb{F}_{2^8}$, polynomials with coefficients 0 or 1 modulo $x^8 + x^4 + x^3 + x + 1$. Adding is bitwise exclusive-or. Multiplying is shift and reduce:

```python
def gmul(a, b):
    p = 0
    while b:
        if b & 1:
            p ^= a          # add (xor) a when this bit of b is set
        a <<= 1
        if a & 0x100:
            a ^= 0x11b      # reduce by the AES polynomial
        b >>= 1
    return p

print(hex(gmul(0x57, 0x83)))   # 0xc1, the worked example in the AES standard
print(hex(gmul(0x53, 0xca)))   # 0x1: 0xca is the inverse of 0x53
```

**Error correction.** Reed-Solomon codes (1960) treat $k$ data symbols as the coefficients of a polynomial of degree below $k$ over a finite field, and send its values at $n > k$ points. Because two different polynomials of degree below $k$ can agree at fewer than $k$ points, the receiver can recover the message from any $k$ correct values, and correct up to $(n-k)/2$ wrong ones.

**Other uses.** Elliptic-curve cryptography works with the points on a curve over a finite field. Fast polynomial arithmetic and factoring algorithms (Berlekamp, Cantor-Zassenhaus) work over finite fields before lifting results. Rings of polynomials are the setting of computer algebra and of Groebner bases.

**Where AI meets it.** The link is indirect. Language-model training is done in floating-point numbers, which are not a field (rounding breaks the rules), but verifying computations cryptographically, as in zero-knowledge proofs of a model's output, requires converting them into arithmetic over a large finite field. Newer encryption schemes that compute on encrypted data work in rings of polynomials, and these are being applied to private model inference, at a large cost in speed. The analogy is loose elsewhere: machine learning does not need exact arithmetic in a finite field, and quantised integer weights ([[quantisation]]) are only loosely related to modular arithmetic.

?? Why can there be no field with exactly 6 members?
- Because 6 is too small.
- *A finite field must have a prime power number of members, and 6 is not one.
- Because 6 is even.
- Because fields must have 7 members.
>> Finite fields exist only with $p^k$ members for a prime $p$; 6 is not a prime power.

## 5
**The frontier.**

**Landmark works.** Galois (in a short 1830 paper on number theory) introduced the arithmetic that gives the finite fields, now called Galois fields, and Moore (1893) showed that there is one for each prime power. Reed and Solomon (1960) gave their codes. Daemen and Rijmen's Rijndael (late 1990s, chosen as AES in 2001) put one specific finite field into every web browser. Regev (2005) introduced the "learning with errors" problem, and Lyubashevsky, Peikert and Regev (2010) gave the ring version, which underlies many designs for encryption expected to resist quantum computers.

**Open problems in the field.**

- *Fast arithmetic.* How quickly can polynomials and integers be multiplied? Harvey and van der Hoeven (2019) multiplied $n$-bit integers in time proportional to $n \log n$, and it is believed, but not proved, that this is the best possible.
- *Discrete logarithms.* In some finite fields, such as those of small characteristic, the problem fell in 2013-2014 to quasi-polynomial methods (Barbulescu, Gaudry, Joux and Thome), while for large prime fields the best known methods remain slow. Whether a fundamentally faster method exists is open.
- *Structure of rings.* Many questions about polynomial rings and the systems of equations that live in them are hard in the worst case, for example finding the number of solutions of equations over finite fields (a topic connected to the Weil conjectures, proved by Deligne in 1974).

**Open problems in the meeting with AI.** Proofs of correct computation (SNARK-style systems) for neural networks are much slower than running the network, and designing networks that are cheap to prove, for example by using finite-field-friendly operations, is an active research area. So is encrypted inference over rings. Security claims for the ring-based schemes rest on belief in the hardness of certain problems, which can only be tested by the efforts of attackers.

**What is still unknown.** The true speed limits of multiplication and of attacks on the hard problems that cryptography relies on, and how far private computation on models can be made practical.

?? What do the ring versions of learning with errors support?
- Faster floating-point arithmetic.
- *Encryption designed to withstand attacks from quantum computers.
- A proof that P equals NP.
- The classification of finite groups.
>> Ring-LWE is the hard problem behind many proposed quantum-resistant encryption schemes.

@@ linear-programming
say: Linear programming finds the best value of a quantity, such as profit, when everything is a straight-line rule and the choices are limited by straight-line constraints.
mixup: Linear programming is not about writing computer programs. The word "programming" is old usage meaning planning or scheduling. Also, "linear" does not make the problem trivial: with millions of variables the best plan is far from obvious.
real: George Dantzig devised the simplex method in 1947 while working on planning problems for the United States Air Force. The method is still in use, and its descendants plan flights, factory output and power grids. Leonid Kantorovich in the Soviet Union had formulated similar problems in 1939, Kantorovich shared the 1975 Nobel memorial prize in economics with Tjalling Koopmans.

## 1
A baker has flour for 40 loaves' worth and an oven that can bake 30 trays a day. Sourdough makes more money per tray than white bread, but uses more flour. How many of each should the baker make?

Draw the choices on a sheet of paper: loaves of white along one side, loaves of sourdough up the other. Each limit, such as "no more than 40 units of flour", cuts the sheet along a straight line and rules out one side. What is left is a region with straight edges and corners, the plans that are allowed.

The profit has a straight-line rule too: so much per white loaf plus so much per sourdough loaf. Slide a ruler across the sheet in the direction of growing profit. The last place the ruler touches the allowed region is the best plan, and it is always at a **corner**.

That is **linear programming**. Airlines do it with millions of choices instead of two, but the shape is the same: straight limits, a straight goal, and the answer at a corner.

?? Where on the allowed region does the best plan sit?
- Always in the middle.
- *At a corner (or along an edge between two best corners).
- Always at the point with the most of one item.
- Anywhere, since all plans are equally good.
>> With a straight-line goal, pushing it as far as the limits allow always ends at a corner of the region.

## 2
A **linear programme** has three ingredients.

- **Variables**: the quantities you choose, for example $x$ trays of white and $y$ trays of sourdough.
- **Constraints**: limits written as straight-line inequalities, such as $2x + 3y \le 40$ (flour) and $x + y \le 30$ (oven), plus $x, y \ge 0$.
- **Objective**: a straight-line formula to maximise or minimise, for example profit $= 3x + 5y$.

The allowed plans are the feasible region. Because every constraint is a straight line (see [[line]]), the region is **convex**: a straight line between two allowed plans lies entirely among allowed plans (see [[convexity]]). That has a powerful consequence: a plan that cannot be improved by small moves is the best plan overall. There are no false peaks.

**What it can model.** Mixing ingredients at least cost, scheduling workers over shifts, choosing which routes to fly, splitting power across a grid, moving goods from factories to shops ([[scheduling-time]]).

**What it is not.** It cannot handle a rule like "profit rises in proportion to the first 100 units but then flattens". Nor can it choose whole numbers: "build 2.7 factories" is useless. Requiring whole numbers (integer programming) is a harder problem.

**A hidden gift: prices.** Every linear programme has a twin, its **dual**, whose variables are prices on the constraints. If one more unit of flour would raise the best profit by 0.8, then 0.8 is the **shadow price** of flour. This is the same idea as the multipliers in [[lagrange]]: a price that tells you what a limit costs you.

**How to think about it.** An expert sees a linear programme as geometry: a many-sided shape in many dimensions, with a ruler (the objective) sliding across it. It generalises school problems of finding the best value of one variable to choosing the best among many, and it is the friendliest case of optimisation, because the shape is [[convexity|convex]] and the answer is exact.

?? What does a shadow price tell you?
- The cheapest day of the week to buy flour.
- *How much the best profit would rise if one limit were relaxed by one unit.
- The number of corners of the region.
- The error in the solver.
>> The dual variable of a constraint measures the value of one more unit of that limited resource.


## 3
**A small linear programme, solved by hand.** Maximise profit $P = 3x + 2y$ subject to

- $x + y \le 4$ (oven time)
- $x \le 3$ (a limit on one ingredient)
- $x + 3y \le 9$ (labour)
- $x \ge 0,\ y \ge 0$

**Step 1: find the corners.** Each corner is where two constraint lines meet and all the others are still satisfied. Checking pairs gives five corners, with their profits:

| Corner | $3x + 2y$ |
|---|---|
| (0, 0) | 0 |
| (3, 0) | 9 |
| (3, 1) | 11 |
| (1.5, 2.5) | 9.5 |
| (0, 3) | 6 |

Check (3, 1): $x + y = 4$ and $x = 3$ both hold with equality, and $x + 3y = 6 \le 9$. Check (1.5, 2.5): $x + y = 4$ and $x + 3y = 9$ meet there, and $x = 1.5 \le 3$. The best is **(3, 1) with profit 11**.

**Step 2: walk the way simplex does.** Instead of listing every corner, start at (0, 0) and move along an edge to a neighbouring corner that improves the profit.

- From (0, 0) profit 0, move along the $x$ axis to (3, 0), profit 9.
- From (3, 0), the neighbours are (0, 0) and (3, 1). Move up to (3, 1), profit 11.
- At (3, 1) the neighbours are (3, 0) with 9 and (1.5, 2.5) with 9.5. Neither is better, so stop.

Because the region is convex, a corner with no better neighbour is the best corner overall. With millions of corners, this walk visits a tiny number of them.

**Step 3: read the prices.** The binding constraints at the optimum are $x + y \le 4$ and $x \le 3$. Find prices $u$ on the first and $w$ on the second that reproduce the profit coefficients: $u + w = 3$ (for $x$) and $u = 2$ (for $y$). So $u = 2$ and $w = 1$. The cost of the resources at these prices is $4(2) + 3(1) = 11$, equal to the best profit. That equality is **strong duality**.

**Test the prices.** Raise the oven limit from 4 to 5. The new best corner is (3, 2) (check $x + 3y = 9 \le 9$) with profit $9 + 4 = 13$, up by 2, which is the price $u$. Raise the ingredient limit from 3 to 4 instead, with oven at 4: the best corner becomes (4, 0) with profit 12, up by 1, which is the price $w$. The labour constraint is slack at the optimum (6 of 9 used), so its price is 0.

?? In the worked example, why does simplex stop at (3, 1)?
- Because it has used up all the constraints.
- *Because both neighbouring corners give lower profit, and on a convex region that means it is the best corner.
- Because the profit is exactly 10 there.
- Because it cannot move along an edge.
>> No neighbour improves the profit (9 and 9.5 against 11), so on a convex region there is nothing better elsewhere.

## 4
**Under the hood (specialist).**

**Standard form and the main theorems.** A linear programme is $\max\, c^{\top}x$ subject to $Ax \le b$, $x \ge 0$. Its dual is $\min\, b^{\top}y$ subject to $A^{\top}y \ge c$, $y \ge 0$.

- **Vertex theorem.** If the feasible region is non-empty and contains no whole line, and the objective is bounded above on it, then the maximum is attained at a vertex.
- **Weak duality.** For any feasible $x$ and $y$, $c^{\top}x \le b^{\top}y$.
- **Strong duality.** If either problem has a finite optimum, so does the other, and the two optimal values are equal.
- **Complementary slackness.** At optimal $x$ and $y$, each constraint is either tight or has price 0, and each variable is either 0 or has a tight dual constraint. This is the same condition as the Karush-Kuhn-Tucker rules in [[lagrange]] for a linear case.

**Algorithms.**

| Method | Idea | Behaviour |
|---|---|---|
| Simplex (Dantzig, 1947) | Walk along edges to better vertices | Usually very fast; some contrived cases take exponentially many steps (Klee and Minty, 1972) |
| Ellipsoid (Khachiyan, 1979) | Shrink an ellipsoid known to contain a solution | First proof of polynomial time; slow in practice |
| Interior point (Karmarkar, 1984) | Move through the inside of the region, guided by a barrier | Polynomial time, and fast for large sparse problems |
| First-order (PDLP and others) | Primal-dual gradient steps on huge problems | Modest accuracy, cheap per step, uses little memory |

Modern solvers such as HiGHS, Gurobi, CPLEX and GLPK combine presolve (removing redundant rows), scaling and one or more of these methods. For small and medium problems the choice is often irrelevant; for very large ones, memory and numerical conditioning decide.

```python
from scipy.optimize import linprog
# linprog minimises, so negate the profit 3x + 2y
res = linprog(c=[-3, -2],
              A_ub=[(1, 1), (1, 0), (1, 3)],
              b_ub=[4, 3, 9],
              bounds=[(0, None), (0, None)],
              method="highs")
print(res.x, -res.fun)          # [3. 1.] 11.0
print(res.ineqlin.marginals)    # prices: [-2. -1.  0.] (signs follow minimisation)
```

**Failure modes.** A model can be *infeasible* (constraints contradict each other) or *unbounded* (profit can grow forever, usually a missing constraint). Badly scaled numbers, mixing values like $10^{-6}$ and $10^{9}$, cause numerical trouble. Degenerate vertices, where more constraints than needed meet, can make simplex stall. Requiring some variables to be whole numbers gives integer programming, which is NP-hard in general ([[complexity]]); solvers handle it by branching and solving a linear relaxation at each step, so linear programming is the inner loop of most practical optimisation.

**Where AI meets it.** The links are specific.

- **Verification.** Checking that a trained network cannot be fooled in a region can be relaxed into linear programmes, with each non-linear unit replaced by a straight-line bound ([[verification]]).
- **Optimal transport.** The Wasserstein distance between two histograms is the answer to a linear programme, used in generative models and in comparing distributions.
- **First-order solvers.** Applegate and colleagues (2021) adapted a primal-dual gradient method, in the spirit of [[gradient-descent]], to linear programmes with billions of entries, borrowing the hardware tricks of machine learning.
- **Learning to solve.** Models are trained to choose branching rules or to predict good starting points for solvers.

The analogy is loose in one respect: training a neural network is a non-linear, non-convex optimisation, so the clean guarantees of linear programming (the best corner is the best answer) do not carry over.

?? What does strong duality say?
- A linear programme always has a whole-number answer.
- *If one of a linear programme and its dual has a finite optimum, so does the other, with the same value.
- Simplex always runs in polynomial time.
- The best corner is never unique.
>> The best profit equals the lowest total price that explains it, which is what makes shadow prices meaningful.

## 5
**The frontier.**

**Landmark works.** Dantzig (1947) gave the simplex method. Klee and Minty (1972) built cubes on which the standard version takes exponentially many steps, and Khachiyan (1979) showed that linear programmes can be solved in polynomial time by a different method, a result that surprised many. Karmarkar (1984) gave an interior-point method that was both polynomial and practical. Spielman and Teng (2004) explained why simplex is fast in practice: if each coefficient of a worst-case problem is nudged by a little random noise, the expected number of steps becomes polynomial ("smoothed analysis"). Applegate and colleagues (2021) showed that first-order methods can handle linear programmes too large for factorisation-based solvers.

**Open problems.**

- *Strongly polynomial time.* Is there an algorithm whose number of arithmetic steps is bounded by a polynomial in the number of variables and constraints alone, independent of how large the numbers are? This is open, and was listed among the "mathematical problems for the next century" by Smale (1998).
- *The polynomial Hirsch question.* Any two corners of a region with $n$ constraints in $d$ dimensions were conjectured to be joined by a path of at most $n - d$ edges. Santos (2012) found counterexamples, but whether the path length is always bounded by a polynomial in $n$ and $d$ is open. A positive answer would be needed for a fast simplex method that follows edges.
- *Near-linear time.* For the special case of network flows, Chen and colleagues (2022) gave an algorithm running in almost linear time. Whether general linear programmes can be solved nearly as fast as reading the input is open.
- *Learning plus solving.* How to combine learned guidance with guarantees. A learned shortcut can be wrong, so systems must either check the answer (a linear programme gives a certificate through its dual, which is cheap to verify) or fall back on exact methods.

**What is still unknown.** The true complexity of linear programming, why simplex works so well on real problems, and how much learned components can speed up exact solvers without losing their guarantees.

?? What does smoothed analysis explain?
- Why linear programmes never have a unique answer.
- *Why simplex is fast on real problems despite exponential worst cases: slightly noisy inputs are rarely bad.
- Why integer programming is easy.
- Why interior-point methods are not used.
>> Spielman and Teng showed that adding small random noise to any input makes the expected simplex running time polynomial.

@@ cardinality
say: Two sets are the same size if their members can be paired off exactly, and by this test the real numbers are a strictly larger infinity than the whole numbers.
mixup: "Infinite" does not mean "all the same size". Having endlessly many members is not the same as having as many as the real numbers: the whole numbers, the even numbers, the fractions and the primes can all be listed one after another, but the real numbers cannot.
real: In December 1873 Georg Cantor wrote to Richard Dedekind that he had found a proof that the real numbers cannot be listed in a sequence, and he published a version in 1874. In 1891 he gave the shorter diagonal argument that is taught today. The idea that infinities come in different sizes met strong opposition from some leading mathematicians of the time, and is now a standard part of mathematics.

## 1
A theatre has a thousand seats and you want to know whether every seat is taken, without counting. Ask everyone to sit down. If nobody is standing and no seat is empty, there are exactly as many people as seats. You compared the two groups by **pairing them off**, no counting needed.

Now try this with infinite groups. Line up all the whole numbers 1, 2, 3, ... and below them the even numbers 2, 4, 6, ... Pair 1 with 2, 2 with 4, 3 with 6, and so on. Every whole number gets a partner, and every even number is somebody's partner. By the pairing test, there are exactly as many even numbers as whole numbers, even though the evens are only half of them. That is strange, but it is how infinity behaves.

So are all infinities the same? Cantor's surprise was no. The numbers on a ruler, with all their decimals, cannot be paired off with the whole numbers. However you try to list them, you always miss some. The whole numbers are an infinity you can list; the real numbers are a bigger one.

?? The even numbers can be paired with the whole numbers by matching n with 2n. What does this show?
- That there are fewer even numbers than whole numbers.
- *That the even numbers and the whole numbers are the same size of infinity.
- That infinity does not exist.
- That every infinity is the same size.
>> Every whole number gets a partner and no even number is left over, so by the pairing test they match.

## 2
**Cardinality** is the measure of the size of a set by pairing. Two sets have the same cardinality if there is a one-to-one pairing between them, which mathematicians call a **bijection**: each member of one set matched with exactly one member of the other, with none left over on either side. A set with the same size as the whole numbers $\{1, 2, 3, \dots\}$ is called **countable**: its members can be listed in a sequence.

Surprising countable sets: the even numbers, the integers (positive, negative and zero), and the fractions. The list of all fractions can be built by sweeping through a grid of numerators and denominators diagonally and skipping repeats.

**Cantor's discovery.** The set of real numbers, such as 0.5, 3.14159... or 0.333..., is not countable. It is bigger. It is called **uncountable**. Moreover, it keeps going: for any set, the set of all its subsets is strictly bigger than the set itself (Cantor's theorem), so there is no largest infinity.

**Why it matters.** Students meet it as the moment infinity stops being a single idea. It also changes how mathematicians reason. It shows that "almost all" real numbers have no description that fits in a sentence, since there are only countably many sentences. And it leads to [[measure-theory]], where one asks how to give a size, in the sense of length or probability, to a set of numbers that is too large to list.

**What it is not.** It is not the same as infinitely many primes: see [[infinitely-many-primes]]. There are infinitely many primes, but a countable infinity, the same size as the whole numbers. Nor is it infinity as a limit, the idea of "getting larger without end" in calculus, which is a different use of the word.

**How to think about it.** An expert thinks of cardinality as the answer to "can I list it?". The proof that the reals cannot be listed uses a trick called the diagonal argument, which works by contradiction ([[reductio]]). The same trick reappears in [[computability]] and [[godel-limits]]. It builds on [[sets-basics]].

?? Which of these sets is uncountable?
- The whole numbers.
- The fractions.
- The primes.
- *The real numbers between 0 and 1.
>> The first three can be listed in a sequence; Cantor's diagonal argument shows the reals cannot.

## 3
**Cantor's diagonal argument, step by step.** Suppose someone claims they have a complete list of all real numbers between 0 and 1, written as decimals. We will build a number that is not on the list.

Here are the first five lines of the supposed list, with the digits after the decimal point:

| Number | 1st digit | 2nd | 3rd | 4th | 5th | ... |
|---|---|---|---|---|---|---|
| $r_1$ | **3** | 1 | 4 | 1 | 5 | ... |
| $r_2$ | 7 | **1** | 8 | 2 | 8 | ... |
| $r_3$ | 5 | 0 | **0** | 0 | 0 | ... |
| $r_4$ | 1 | 2 | 3 | **4** | 5 | ... |
| $r_5$ | 9 | 9 | 9 | 9 | **9** | ... |

Take the diagonal digits (in bold): 3, 1, 0, 4, 9. Now build a new number $d$ digit by digit: for each diagonal digit, write 5 unless that digit is already 5, in which case write 6. Here the diagonal digits are 3, 1, 0, 4, 9, none of them is 5, so $d = 0.55555\ldots$

Now compare $d$ with each listed number:

- $d$ differs from $r_1$ in the 1st digit (5 against 3).
- $d$ differs from $r_2$ in the 2nd digit (5 against 1).
- $d$ differs from $r_3$ in the 3rd digit.
- and so on: $d$ differs from $r_n$ in the $n$th digit.

So $d$ is not on the list. Using only the digits 5 and 6 avoids the technicality that a number such as 0.4999... equals 0.5000..., so two different-looking decimals might represent the same number. Since the list could have been any list, no list contains every real number. The reals cannot be listed.

**Pairing the fractions with the whole numbers.** List fractions by the sum of numerator and denominator: sum 2: 1/1; sum 3: 1/2, 2/1; sum 4: 1/3, 3/1 (skip 2/2 as a repeat); and so on. Every fraction appears at a definite position, so the fractions are countable.

**The pattern.** Listing works for the fractions because they can be reached one by one. It fails for the reals because for any list, the diagonal makes a number that escapes.

?? In the diagonal argument, why is the new number $d$ not on the list?
- Because it has infinitely many digits.
- *Because for each $n$, it differs from the $n$th listed number in its $n$th digit.
- Because it is a fraction.
- Because it is greater than 1.
>> $d$ was built to disagree with each listed number at one place, so it matches none of them.

## 4
**Under the hood (specialist).**

**Definitions.** Write $|A| \le |B|$ if there is a one-to-one map from $A$ into $B$, and $|A| = |B|$ if there is a bijection. The **Schroeder-Bernstein theorem** says that if $|A| \le |B|$ and $|B| \le |A|$, then $|A| = |B|$. The cardinality of the whole numbers is written $\aleph_0$ (aleph-null).

**Cantor's theorem.** For any set $A$, there is no onto map from $A$ to its power set $\mathcal{P}(A)$ (the set of all subsets). Proof: given $f : A \to \mathcal{P}(A)$, let $D = \{a \in A : a \notin f(a)\}$. If $D = f(b)$ for some $b$, then $b \in D$ exactly when $b \notin D$, a contradiction. So $D$ is missed by $f$. This is the diagonal argument in general form, and $|A| < |\mathcal{P}(A)|$ always.

**Size of the reals.** The reals have cardinality $2^{\aleph_0}$, the same as the power set of the whole numbers, since a real number in $[0,1]$ can be written as an infinite binary expansion, which amounts to a subset of the whole numbers. The plane has the same cardinality as the line: Cantor showed in 1877 that the unit square can be paired with the unit interval, to his own astonishment.

**Arithmetic of infinite cardinals.** With the axiom of choice, every infinite cardinal $\kappa$ satisfies $\kappa + \kappa = \kappa \cdot \kappa = \kappa$. Powers are subtler: **Konig's theorem** implies that $2^{\aleph_0}$ cannot be $\aleph_\omega$, and more generally that its cofinality is uncountable.

**The axiom of choice.** To compare any two sets, one needs choice. It is equivalent to the statement that every set can be well-ordered, and to the statement that any two cardinals are comparable. Without choice there are sets that are neither bigger, smaller nor equal to others.

**The continuum hypothesis (CH).** There is no cardinality strictly between $\aleph_0$ and $2^{\aleph_0}$. Gödel (1938, published in detail 1940) showed that CH cannot be disproved from the standard axioms of set theory (ZFC), assuming ZFC itself is consistent. Cohen (1963), with his method of forcing, showed that CH cannot be proved from them either. So CH is **independent** of ZFC.

**A relevant consequence for computing.** There are only countably many programs, since each is a finite string of symbols, but uncountably many subsets of the whole numbers, i.e. uncountably many yes/no questions about whole numbers. So most such questions have no program that answers them. This counting argument shows that non-computable problems exist before any particular one is exhibited; [[computability]] finds specific ones.

**Where AI meets it.** The link is real but modest. The counting argument above says that no learning system that is a finite program, or has finitely many parameters of finite precision, can represent more than a countable (in practice finite) set of functions, so neural networks approximate rather than capture the real-valued functions they target. The analogy is loose beyond that: practical machine learning works with finite data and finite precision, where the distinction between countable and uncountable does not arise.

?? Which statement about the continuum hypothesis is correct?
- It was proved true by Cohen in 1963.
- It was proved false by Godel in 1938.
- *It can be neither proved nor disproved from the usual axioms of set theory, assuming those axioms are consistent.
- It says the reals are countable.
>> Godel showed it cannot be disproved and Cohen showed it cannot be proved, from ZFC.

## 5
**The frontier.**

**Landmark works.** Cantor's papers of 1874 and 1891 introduced uncountability and the diagonal method. Godel (1940) and Cohen (1963) established the independence of the continuum hypothesis. Foreman, Magidor and Shelah (1988) showed that a powerful forcing axiom, Martin's Maximum, is consistent relative to a large cardinal and decides the size of the continuum: it makes $2^{\aleph_0} = \aleph_2$. This stands against the idea that CH is the natural answer.

**The open question is what "true" means here.** Positions differ.

- *Universe view.* There is one real universe of sets and CH is either true or false in it, even if we do not yet know which. Woodin's "Ultimate L" programme (from about 2010) aims to identify a canonical picture of the universe. If its central conjecture were proved and the universe were that picture, CH would hold; Woodin earlier argued the opposite, that CH is false. The programme is unfinished and is not accepted as settled.
- *Multiverse view.* Hamkins (2012) argues that there are many equally legitimate universes of set theory, and the question has no single answer.
- *Pragmatic view.* Many working mathematicians do not need CH, and so leave the question aside.

**Other open matters.** The size of $2^{\aleph_\omega}$ and other powers of larger cardinals is constrained by Shelah's pcf theory (for example, if $\aleph_\omega$ is a strong limit, then $2^{\aleph_\omega} < \aleph_{\omega_4}$), but exact values are not decided by the usual axioms. Large-cardinal axioms are widely used as candidates for new axioms, and they have settled many questions about definable sets of reals, but none is known to settle CH. Whether any proposal for a new axiom should count as justified is a live debate about mathematical evidence.

**Meeting with AI.** Formalising set theory in [[proof-assistants]] makes the independence results checkable by machine. It also raises a question for automated reasoning: a system proving theorems cannot treat an independent statement as either true or false without choosing axioms.

**What is still unknown.** Whether CH has a determinate truth value, and by what kind of argument that could ever be decided.

?? What did Foreman, Magidor and Shelah's work on Martin's Maximum show?
- That CH is provable.
- *That a strong axiom, consistent relative to a large cardinal, makes the continuum equal to the second uncountable cardinal.
- That the reals are countable.
- That large cardinals cannot exist.
>> Martin's Maximum decides the size of the continuum, in a way that disagrees with CH, so CH is not forced by natural-seeming strengthening of the axioms.

@@ computability
say: Turing showed that no program can look at any other program and its input and always say whether it will finish, so some well-posed questions have no general algorithm.
mixup: Undecidable does not mean "very hard" or "slow". A hard problem has an algorithm that takes too long. An undecidable problem has no algorithm at all, however long you wait or however fast the computer. It also does not mean that no single program's behaviour can ever be worked out: many particular programs can be analysed, just not all of them by one method.
real: Alan Turing's 1936 paper "On computable numbers" defined what a machine following a procedure can do and proved that one question, whether a given machine will ever stop, cannot be settled by any such machine. Alonzo Church reached a related result independently in 1936 by a different route, so the result is often credited to both.

## 1
Imagine a friend who claims to have built a perfect bug-spotter: you hand it any program and any input, and it tells you, in finite time, whether the program will finish or run forever. You would pay a lot for that. Every programmer has wished for it.

Here is a way to catch your friend out. Write a new program called Trouble. Trouble takes a program as input, asks the bug-spotter "will this program stop when it is fed its own text?", and then does the opposite: if the answer is "yes, it stops", Trouble goes into an endless loop. If the answer is "no, it runs forever", Trouble stops at once.

Now give Trouble itself as its own input. If the bug-spotter says Trouble will stop, Trouble loops. If the bug-spotter says it will not stop, Trouble stops. Either way the spotter is wrong. So no such perfect spotter can exist, however clever its design.

That result, found by Alan Turing in 1936, is the **halting problem**. It shows that some questions are well-posed, with a clear yes or no answer for each program, and yet no algorithm can answer them all.

?? What does Trouble do when the spotter says "it will stop"?
- It stops.
- *It loops forever.
- It crashes the spotter.
- It prints the answer.
>> Trouble is built to do the opposite of whatever the spotter predicts about it.

## 2
An **algorithm** (see [[algorithm]]) is a step-by-step procedure that always gives an answer. A question is **decidable** if some algorithm answers it correctly for every input and always stops. It is **undecidable** if no algorithm can.

**The halting problem**: given a program $P$ and an input $x$, decide whether $P$ eventually stops on $x$. Turing proved this undecidable.

Notice that it is not that we cannot decide halting for any program. For many, we can: a program with no loops obviously stops. The claim is about a single method that works for all programs, which does not exist.

**Why it matters.** Many other questions inherit the difficulty, by a method called a reduction: if you could solve question B, you could solve halting. "Does this program ever print the word hello?", "do these two programs always give the same answer?", "does this program ever crash?" are all undecidable in general. Rice's theorem (1953) says this applies to essentially every question about what a program does. So no tool can find every bug in every program. Compilers, static analysers and verifiers settle for tools that are sound but incomplete: they may say "unknown" or raise false alarms ([[verification]]).

**What it is not.** Undecidable is not the same as hard. A problem like finding the best route through many cities is believed hard, and hard problems are the subject of [[complexity]]. But an algorithm exists: try all routes. An undecidable problem has no algorithm at all.

**How to think about it.** An expert carries one picture: there are more questions than programs. Programs can be listed (each is a finite text), but the set of all yes/no questions about programs cannot, by the counting argument of [[cardinality]]. So non-computable problems must exist, and Turing's proof, using the same diagonal trick, produces a particular one. The same self-reference lies behind Godel's incompleteness theorems ([[godel-limits]]).

?? Which of these does the halting problem rule out?
- A program that checks whether a particular small program stops.
- *A single program that correctly decides, for every program and input, whether it stops.
- Running programs that never stop.
- Writing programs that call themselves.
>> The theorem is about one method that covers every program; individual programs can often be analysed.

## 3
**The proof, laid out as steps.** Suppose, for contradiction, that there is a program `halts(p, x)` that always returns True if program `p` stops on input `x` and False if it runs forever.

```python
def trouble(p):
    if halts(p, p):      # ask: does p stop when fed its own text?
        while True:      # if yes, loop forever
            pass
    else:
        return           # if no, stop at once
```

Now ask what `trouble(trouble)` does.

| `halts(trouble, trouble)` says | Then `trouble(trouble)` does | Was the answer right? |
|---|---|---|
| True (it stops) | loops forever | No |
| False (it runs forever) | stops | No |

Both rows contradict. So `halts` cannot exist. The assumption led to a contradiction ([[reductio]]).

**A reduction by hand.** Suppose someone offers a program `prints_hello(p)` that decides whether program `p` ever prints "hello". We can use it to solve halting, which is impossible, so it cannot exist either. Given $P$ and input $x$, build a new program $Q$: run $P$ on $x$; if that finishes, print "hello". Then $Q$ prints "hello" exactly when $P$ stops on $x$. So `prints_hello(Q)` answers the halting question. Since halting is undecidable, `prints_hello` cannot exist.

**What can be done instead.** Running a program for a fixed number of steps and seeing if it stops gives a one-sided answer. If it stops within the limit, you know. If not, you do not know. The halting problem is **semi-decidable**: there is a method that says "yes" whenever the answer is yes, but may run forever when the answer is no.

**A concrete taste.** The Collatz process: from $n$, halve it if even, otherwise replace it by $3n + 1$, and stop at 1. Starting from 6 it goes 6, 3, 10, 5, 16, 8, 4, 2, 1 and stops after 8 steps. Nobody knows whether it stops from every start. If you could settle that, you would know the answer for this one tiny program, which shows how simple the programs hard to analyse can be.

?? Why does the table show a contradiction either way?
- Because `halts` is too slow.
- *Because `trouble` does the opposite of whatever `halts` predicts about it.
- Because `trouble` never runs.
- Because both answers are correct.
>> Whichever answer `halts` gives about `trouble(trouble)`, the behaviour of `trouble` makes it false.

## 4
**Under the hood (specialist).**

**Models and the thesis.** Turing machines, Church's lambda calculus and recursive functions (Godel, Kleene) define the same class of computable functions. The **Church-Turing thesis** says that this class captures what any step-by-step mechanical procedure can compute. It is a thesis, not a theorem, since "mechanical procedure" is an informal notion.

**Core results.**

- The halting set $K = \{(P, x) : P \text{ halts on } x\}$ is **computably enumerable**: you can list its members by running all programs in parallel. Its complement is not. A set is decidable exactly when both it and its complement are computably enumerable.
- **Rice's theorem** (1953). Let $S$ be a set of programs that depends only on the function each program computes (a semantic property), and that is neither empty nor containing every program. Then membership of $S$ is undecidable.
- **Reductions** transfer undecidability. Hilbert's tenth problem asked for an algorithm to decide whether a polynomial equation with whole-number coefficients has whole-number solutions. Davis, Putnam and Robinson laid the ground, and Matiyasevich (1970) completed the proof that none exists.
- **Kolmogorov complexity** (the length of the shortest program printing a given text) is not computable.
- **Busy beaver**: $BB(n)$ is the largest number of steps a halting $n$-state Turing machine can run. It grows faster than any computable function. $BB(5) = 47{,}176{,}870$ was proved in 2024 by the collaborative bbchallenge project, with a machine-checked proof in Coq. $BB(6)$ is not known.

**Decidable islands.** Presburger arithmetic (addition only, Presburger 1929) is decidable. Tarski's theory of the real numbers with addition, multiplication and order is decidable. Equivalence of finite automata and reachability in finite-state systems are decidable. Termination of a program with finite memory is decidable in principle, but the state space is astronomical. Restrictions such as bounded loops or a limited language buy decidability at the cost of expressiveness; this is the central trade in type systems and verifiers.

**Where AI meets it.** The connection is practical and specific. First, [[verification]] of code or models: because of Rice's theorem, a tool that checks that code matches a specification can be sound or complete but not both for all programs, which is why AI-written code needs tests and bounded checks ([[proof-assistants]] can check a proof but cannot invent one for every true statement). Second, expressive power: Siegelmann and Sontag (1992) showed that recurrent networks with unbounded precision can simulate Turing machines, and Perez, Barcelo and Marinkovic (2021) showed that transformers can too under idealised assumptions. The analogy is loose: real networks have finite memory and precision, so strictly they are finite-state machines, and what matters in practice is what they learn to compute, not what they could compute in principle. Third, claims that an AI will "solve everything" cannot include a method that decides halting.

?? Rice's theorem applies to which kind of question?
- Any question about the running time of a program.
- *Any non-trivial question about what function a program computes.
- Only questions about programs without loops.
- Only questions about the length of the program text.
>> The theorem covers non-trivial properties of the computed function; properties of the text itself, such as its length, are decidable.

## 5
**The frontier.**

**Landmark works.** Turing (1936) and Church (1936) gave the first undecidability results. Rice (1953) generalised them. Matiyasevich (1970) settled Hilbert's tenth problem. Yedidia and Aaronson (2016) built an explicit Turing machine with 7,910 states that halts only if ZFC is inconsistent, so ZFC cannot prove that it runs forever, assuming ZFC is consistent. Later work by others shrank such machines to under a thousand states. Ji, Natarajan, Vidick, Wright and Yuen (2020) proved that the class of problems with quantum provers who share entanglement equals the class of computably enumerable problems (called $MIP^* = RE$), which solved a long-standing problem in operator algebras as a by-product.

**Open problems.**

- *Where decidability ends.* Mapping which classes of programs, equations or games are decidable is ongoing. For example, the reachability problem for vector addition systems, a model of concurrent processes, is decidable but was shown in 2021 to be Ackermann-complete (Czerwinski and Orlikowski; Leroux, independently), so its cost is beyond any tower of exponentials.
- *Concrete simple cases.* Collatz-like iterations are known to be undecidable in generalised form (Conway, 1972), but the original Collatz question remains open, and whether it could be independent of arithmetic is unknown.
- *Busy beaver values.* $BB(6)$ and beyond are linked to hard open problems in number theory, and the true values may be unprovable in practice.
- *Quantum computers.* They compute exactly the same functions as classical ones (Deutsch, 1985); they may be faster, but cannot decide halting. Whether any physical process could compute beyond Turing machines (a "hypercomputer") is a question about physics, and no one has found one.
- *Machine learning.* Which properties of trained networks can be checked, given the barriers of Rice's theorem, and what good approximate or probabilistic checks look like, is under active study.

**What is still unknown.** Whether the physical world permits any computation beyond Turing machines, and how much of programme analysis can be made practical by accepting partial answers.

?? What do quantum computers change about computability?
- They can decide the halting problem.
- *Nothing about which functions are computable, though they may change how fast some are computed.
- They make every problem decidable.
- They make Turing machines obsolete as a model.
>> Quantum computers can be simulated by classical ones, only more slowly, so the set of computable functions is the same.

@@ stochastic-calculus
say: Stochastic calculus extends differential equations by adding a random push at every instant, so the path jitters even when its trend is smooth.
mixup: The random term is not a small ordinary change that follows the usual rules of calculus. Over a short time $dt$ the random push is about the size of $\sqrt{dt}$, far bigger than $dt$, so squares of the noise cannot be ignored and the ordinary chain rule needs an extra term.
real: Louis Bachelier's 1900 doctoral thesis in Paris modelled the price of a stock as a random motion, five years before Einstein's 1905 paper on the jittering of tiny particles in water. It was little noticed for decades. In 1973 Black and Scholes, and Merton, gave the option-pricing formulas built on the same kind of equation, and Scholes and Merton received the 1997 economics prize for it.

## 1
Picture a boat drifting down a river. The current carries it steadily east, say one metre each second. If that were all, you could write the position as a plain formula. But gusts of wind also shove the boat sideways, a little this way, a little that way, every instant. Its track is a smooth trend with a nervous wobble on top.

An ordinary differential equation can describe the trend: "speed is one metre per second". It has no place for the gusts. **Stochastic calculus** adds one. The equation says how the boat changes in the next instant: a steady part, plus a random part whose size you choose.

Two things are surprising. First, the wobble is so jagged that the path has no definite speed at any moment: zoom in as far as you like and it stays rough. Second, the usual rules of calculus break, and a corrected set of rules is needed. Those rules are what let banks price options, physicists follow a grain of pollen, and computer scientists make pictures out of noise.

?? What does a stochastic differential equation add to an ordinary one?
- A faster solver.
- *A random push at every instant.
- A second unknown function.
- A limit on how large the answer can be.
>> The extra term is noise, so the solution is a random path rather than a single curve.

## 2
A **stochastic differential equation** (SDE) is written

$$dX_t = \mu(X_t, t)\,dt + \sigma(X_t, t)\,dW_t$$

where the **drift** $\mu$ is the steady push, the **diffusion** (or volatility) $\sigma$ is the size of the random push, and $W_t$ is a **Wiener process**, the mathematical form of [[brownian-motion]]. It starts at 0, its path is continuous, and its increments over separate time intervals are independent and [[gaussian]], with variance equal to the length of the interval: $W_t - W_s \sim N(0, t-s)$.

Compare with an ordinary [[ode-basics|differential equation]]: the drift term is that. The new term is the noise, and what makes it new is its size. Over a step of duration $dt$ the noise changes by about $\sqrt{dt}$. Its square is about $dt$, which is the same order as the drift step, so it cannot be dropped when you use the chain rule.

**Itô's lemma** is the corrected chain rule. For a smooth function $f$:

$$df(X_t) = f'(X_t)\,dX_t + \tfrac12 f''(X_t)\,\sigma^2\,dt$$

The second term is the extra piece. Without noise ($\sigma = 0$) it vanishes and you recover ordinary calculus.

**Where you meet it.** Banks price options with it, physicists model random motion of particles, biologists model noisy population change, and engineers filter noisy signals. It is taught in finance and applied-probability courses, and it is the foundation of diffusion models in image generation ([[diffusion]]).

**What it is not.** It is not just "calculus with error bars". The path of the solution is itself random, and each run gives a different one. Statements are about distributions of paths: averages, spreads, the chance of crossing a level.

**How to think about it.** An expert sees an SDE as two layers: a trend, which is ordinary calculus, plus an accumulation of tiny independent Gaussian shocks. It builds on [[ode-basics]] and [[brownian-motion]], and making the integral against a jagged path precise needs [[measure-theory]].

?? Why does ordinary calculus need an extra term when noise is present?
- Because noise is always large.
- *Because the noise over a short time $dt$ has size about $\sqrt{dt}$, so its square is of order $dt$ and cannot be ignored.
- Because $dt$ is negative.
- Because the solution is not continuous.
>> Squares of the noise do not vanish faster than the time step, which produces the extra term in Itô's lemma.

## 3
**Geometric Brownian motion, by hand.** A model for a share price $S$: $dS = \mu S\,dt + \sigma S\,dW$, with $\mu = 0.08$ (8% a year drift) and $\sigma = 0.2$ (20% a year volatility). Start at $S_0 = 100$.

**Step 1: simulate with Euler-Maruyama.** Use four steps of $dt = 0.25$ years. Each step: $S_{new} = S + \mu S\,dt + \sigma S\,\Delta W$, where $\Delta W = Z\sqrt{dt} = 0.5Z$ and $Z$ is a standard normal draw. Take the draws $Z = 0.5, -1.0, 0.3, 1.2$ (made up for illustration).

| Step | $S$ | Drift $\mu S\,dt$ | $\Delta W$ | Noise $\sigma S\,\Delta W$ | New $S$ |
|---|---|---|---|---|---|
| 1 | 100.00 | 2.00 | 0.25 | 5.00 | 107.00 |
| 2 | 107.00 | 2.14 | -0.50 | -10.70 | 98.44 |
| 3 | 98.44 | 1.97 | 0.15 | 2.95 | 103.36 |
| 4 | 103.36 | 2.07 | 0.60 | 12.40 | 117.83 |

The noise terms (up to 12) are far larger than the drift terms (about 2) in each step, which shows the $\sqrt{dt}$ against $dt$ effect: for small steps the noise dominates the step.

**Step 2: the Itô correction.** Apply Itô's lemma to $f(S) = \ln S$. With $f' = 1/S$ and $f'' = -1/S^2$:

$$d\ln S = \frac{dS}{S} - \frac12\frac{\sigma^2 S^2}{S^2}dt = \left(\mu - \tfrac12\sigma^2\right)dt + \sigma\,dW$$

So $\ln S_t$ drifts at rate $\mu - \sigma^2/2 = 0.08 - 0.02 = 0.06$, not 0.08, and

$$S_t = S_0 \exp\!\left[\left(\mu - \tfrac12\sigma^2\right)t + \sigma W_t\right].$$

**Step 3: check against the draws.** Use the exact formula over the same four steps, since its exponent adds up piece by piece: each step multiplies $S$ by $\exp(0.015 + 0.1Z)$. Multiplying for the draws above gives $100 \times 1.1735\ldots = 117.35$. The Euler version gave 117.83, close, and the gap shrinks as the steps get smaller.

**Step 4: what the correction means.** At $t = 1$ the typical (median) value of $S$ is $100\,e^{0.06} \approx 106.2$, but the average over many paths is $100\,e^{0.08} \approx 108.3$. The average is pulled above the median by the rare large rises, and the correction $\sigma^2/2$ is the difference between the two growth rates.

?? Why is the typical (median) growth rate of $S$ lower than the average rate $\mu$?
- Because the simulation is wrong.
- *Because the log of $S$ drifts at $\mu - \sigma^2/2$, and rare large gains pull the average above the median.
- Because $\sigma$ is negative.
- Because $dt$ is large.
>> Itô's lemma gives the log price a drift of $\mu - \sigma^2/2$, so the middle of the distribution grows slower than its mean.

## 4
**Under the hood (specialist).**

**The Itô integral.** For a suitably adapted process $H$ (one that depends only on the past) with $\mathbb{E}\int_0^T H_t^2\,dt < \infty$, the integral $\int_0^T H\,dW$ is defined as a limit in mean square of sums $\sum H_{t_i}(W_{t_{i+1}} - W_{t_i})$, with $H$ evaluated at the **left** end of each interval. It is a martingale with $\mathbb{E}\left[\left(\int H\,dW\right)^2\right] = \mathbb{E}\int H^2\,dt$ (the Itô isometry). The path of $W$ has unbounded variation, so the integral cannot be defined path by path in the ordinary way; this is why [[measure-theory]] is needed.

**Itô versus Stratonovich.** Evaluating $H$ at the midpoint gives the Stratonovich integral, which obeys the ordinary chain rule but is not a martingale. The two give different equations for the same physics unless the drift is adjusted. Finance uses Itô, because it matches the idea of not seeing the future; physics models of noise as a limit of smooth random forces tend to use Stratonovich.

**Existence and uniqueness.** If $\mu$ and $\sigma$ are Lipschitz in $x$ and grow at most linearly, then for every starting point there is a unique strong solution (Itô). Weaker conditions give weak solutions or fail.

**The equation for the density.** The probability density $\rho(x,t)$ of $X_t$ satisfies the Fokker-Planck equation

$$\partial_t \rho = -\partial_x(\mu\rho) + \tfrac12\,\partial_x^2(\sigma^2 \rho).$$

**Numerics.**

| Scheme | Idea | Strong order | Weak order |
|---|---|---|---|
| Euler-Maruyama | Step with drift plus $\sigma\,\Delta W$ | 0.5 | 1 |
| Milstein | Add the next term, using $\sigma'$ | 1 | 1 |

"Strong" measures error on each path; "weak" measures error in averages. Use Monte Carlo ([[monte-carlo]]) over many paths for averages, whose error shrinks like one over the square root of the number of paths.

```python
import numpy as np
def euler_maruyama(mu, sigma, x0, T, n, rng):
    dt = T / n
    x = np.empty(n + 1); x[0] = x0
    for i in range(n):
        dW = rng.normal(0.0, np.sqrt(dt))
        x[i + 1] = x[i] + mu(x[i]) * dt + sigma(x[i]) * dW
    return x
```

**Where AI meets it.** The link is direct. Diffusion models for images ([[diffusion]]) define a forward SDE that gradually adds noise to data, and generate by running the reverse-time SDE. Anderson (1982) showed that the reverse of a diffusion is again a diffusion, with a drift that includes the **score**, the gradient of the log density of the noisy data. A network is trained to estimate that score; Song and colleagues (2021) set out this view, which unifies earlier denoising models (Ho and colleagues, 2020) with continuous-time SDEs. Langevin dynamics, an SDE that moves downhill on a log density plus noise, is a tool for sampling. The analogy to training is looser: the noise in stochastic [[gradient-descent]] has been modelled by an SDE, but that noise is not Brownian and depends on the data and batch size, so the match is approximate.

?? In an Itô integral, at which point of each time interval is the integrand evaluated?
- The middle.
- *The left end, so only the past is used.
- The right end.
- A random point.
>> Using the left end keeps the integrand non-anticipating, which makes the integral a martingale.

## 5
**The frontier.**

**Landmark works.** Wiener (1923) constructed Brownian motion rigorously. Ito (1940s, with the lemma in 1951) built the calculus. Black and Scholes (1973) and Merton (1973) priced options. Lyons (1998) introduced rough paths, which define solutions of equations driven by very irregular signals path by path, without probability. Hairer (2014) created regularity structures to give meaning to equations driven by noise in space as well as time, such as the Kardar-Parisi-Zhang equation for growing surfaces, and received a Fields Medal in 2014. Song and colleagues (2021) tied score-based generative models to SDEs. Chen, Chewi, Li, Li, Salim and Zhang (2022) proved that, given a good enough estimate of the score, diffusion models can sample from a very wide class of distributions, under mild assumptions, with a number of steps that grows only polynomially in the dimension.

**Open problems in the field.**

- *Singular equations.* Many equations from physics are driven by noise so rough that products of terms are not defined. Regularity structures and paracontrolled calculus cover large classes but not all, and the equations for turbulence remain out of reach.
- *High dimensions.* Fokker-Planck equations and SDE sampling in thousands or millions of dimensions suffer from the curse of dimensionality; there is little theory of when discretisation errors stay controlled.
- *Model risk in finance.* The constant-volatility model above is known to be wrong in practice: volatility moves, and prices jump. Richer models exist, and choosing among them is a matter of judgement as much as of theory.

**Open problems where it meets AI.** How well score estimates need to be for good samples in practice, how few steps a sampler can take (many recent methods cut hundreds of steps to a handful), whether noise processes other than Gaussian ones work better, and how to guarantee that generated samples do not reproduce training data.

**What is still unknown.** A general theory for noisy equations in infinitely many dimensions, and guarantees for learned SDEs in realistic settings.

?? What did Anderson's 1982 result say about diffusions?
- That they cannot be reversed in time.
- *That the time reversal of a diffusion is again a diffusion, with a drift involving the gradient of the log density.
- That the noise must be zero.
- That Brownian motion is differentiable.
>> This reverse-time result is what lets diffusion models generate data by running the noising process backwards, once the score is learned.

@@ measure-theory
say: Measure theory says precisely how to give length, area or probability to a very wide family of sets, and it shows why some sets are too awkward to be given a size at all.
mixup: Having probability zero does not mean impossible. For a number picked evenly at random from 0 to 1, each exact value has chance zero, yet one of them is picked. Also, not every set has a size: some sets cannot be given a length consistently.
real: Andrey Kolmogorov's 1933 book on the foundations of probability, written in German, built probability theory on measure theory, which Lebesgue had developed around 1902. Before that, probability had been a collection of methods without a single agreed foundation. Almost every university probability course now follows his set-up.

## 1
Throw a dart at a ruler of length one metre, so that it is equally likely to land anywhere. What is the chance it lands within the first 20 centimetres? Naturally 20%. What is the chance it lands at exactly the 50 cm mark, not 50.0001, not 49.9999, but exactly 50? The mark has no width. The chance is **zero**.

Yet the dart lands somewhere, and wherever it lands, that exact point had chance zero. So a chance of zero cannot mean impossible. The way out is to give chances to stretches, not to single points: a stretch of length $L$ has chance $L$, and a single point has length zero.

To make this exact, we need a rule that says which sets can have a size, how to add up the sizes of pieces, and what happens with infinitely many pieces. That rule book is **measure theory**.

It also holds a surprise. Some sets of points are so scattered that no consistent length can be given to them at all, and so we must be careful about which sets we ask about.

?? A dart lands evenly at random on a 1-metre ruler. What is the chance it lands at exactly the 50 cm mark?
- 1 in 100
- *Zero, even though that point is not impossible.
- One half
- It cannot be known.
>> A single point has no length, so it gets chance zero, but some point must be hit.

## 2
A **measure** gives each set in a chosen family a size, a number from 0 to infinity, so that the sizes of non-overlapping pieces add up, even for **countably many** pieces. The family of sets that get a size is a **$\sigma$-algebra**: it contains the whole space, contains the complement of each set in it, and contains the union of any countable list of its sets. The sets in it are called **measurable**.

- **Length** on the real line is a measure (the Lebesgue measure).
- **Probability** is a measure whose total size is 1.
- Area and volume are measures in two and three dimensions.

The rule of adding up infinitely many pieces is what makes limits behave, and it gives a new way of integrating, the **Lebesgue integral**. Instead of cutting the horizontal axis into thin strips, as in [[integrals]] taught at school, it sorts the values of the function by size and measures how much of the space takes each value. It handles far wilder functions and swaps limits and integrals safely.

**Why it matters.** University probability rests on it. It explains how a continuous quantity such as a height or a waiting time can have probability zero at each point while the probabilities of ranges are positive. A [[densities|probability density]] is just a way of giving a measure by its areas under a curve. It underlies [[stochastic-calculus]], since random paths are points in a very large space that needs its own measure.

**What it is not.** It is not a new kind of arithmetic. It is a careful bookkeeping system, whose point is to say exactly which questions have answers.

**How to think about it.** An expert thinks "measure = a consistent way to assign size and add". It builds on [[integrals]], the [[completeness-reals|completeness of the real numbers]] and on [[cardinality]]: size of a set is not the same as how many members it has. A countable set of points on the line has length zero, while a set may be uncountable and still have length zero.

?? What is the main extra requirement a measure must satisfy beyond adding two non-overlapping pieces?
- It must be negative on some sets.
- *The sizes of countably many non-overlapping pieces must add up to the size of their union.
- It must be defined on every set.
- It must only take whole-number values.
>> Countable additivity is what lets limits and infinite sums behave well.

## 3
**Three sets, sized by hand.**

**1. The fractions have length zero.** The rational numbers between 0 and 1 can be listed: $q_1, q_2, q_3, \dots$ (they are countable; see [[cardinality]]). Pick a tiny number $\varepsilon > 0$, say 0.001. Cover $q_1$ with an interval of length $\varepsilon/2$, $q_2$ with one of length $\varepsilon/4$, $q_3$ with $\varepsilon/8$, and so on. The intervals together cover every fraction, and their total length is at most

$$\frac{\varepsilon}{2} + \frac{\varepsilon}{4} + \frac{\varepsilon}{8} + \cdots = \varepsilon.$$

Since $\varepsilon$ can be as small as we like, the fractions have length zero. Even though they are packed in everywhere between any two numbers, they take up no room.

**2. The Cantor set.** Start with the interval $[0,1]$. Remove the open middle third $(1/3, 2/3)$. From each of the two remaining pieces, remove its middle third, and repeat forever. The amounts removed are

| Stage | Pieces removed | Length each | Total removed |
|---|---|---|---|
| 1 | 1 | 1/3 | 1/3 |
| 2 | 2 | 1/9 | 2/9 |
| 3 | 4 | 1/27 | 4/27 |
| $n$ | $2^{n-1}$ | $1/3^n$ | $2^{n-1}/3^n$ |

The total removed is $\sum_{n \ge 1} 2^{n-1}/3^n = \frac{1/3}{1 - 2/3} = 1$. So what is left has length $1 - 1 = 0$. Yet the Cantor set is **uncountable**: its points are exactly the numbers in $[0,1]$ with a base-3 expansion using only the digits 0 and 2, and these can be matched with all the infinite sequences of two choices. So a set can be as large as the reals in the counting sense, and zero in the length sense.

**3. A probability.** A number is chosen evenly from $[0,1]$. Then $P(0.2 \le X \le 0.5) = 0.3$, $P(X = 0.5) = 0$, and by adding countably many zeros, $P(X \text{ is a fraction}) = 0$. With probability 1 the number chosen is irrational. And "probability zero" for the rational case is not "impossible": the number could be 1/2.

**A warning.** For a few awkward sets, no consistent length exists. Vitali (1905), using the axiom of choice, built a set of points of $[0,1]$ that cannot be measured. Suppose it had a length. Countably many shifted copies of it fit together to make the whole interval with no overlap. If each had length zero, the total would be zero; if each had a positive length, the total would be infinite. Neither equals 1, so no length can be assigned. That is why we restrict to measurable sets.

?? What is the total length of the fractions between 0 and 1?
- 1
- 0.5
- *0
- Infinite
>> They can be covered by intervals whose total length is as small as we like, so their length is zero.

## 4
**Under the hood (specialist).**

**Construction.** A measure space is a triple $(\Omega, \mathcal{F}, \mu)$: a set, a $\sigma$-algebra $\mathcal{F}$ of subsets, and a map $\mu : \mathcal{F} \to [0, \infty]$ with $\mu(\emptyset) = 0$ and $\mu\left(\bigcup_i A_i\right) = \sum_i \mu(A_i)$ for countable disjoint families. The **Borel** $\sigma$-algebra is the smallest one containing all open sets. **Caratheodory's extension theorem** builds a measure from a rule on simple sets (such as lengths of intervals) provided it is countably additive on them; this gives Lebesgue measure.

**Integration.** For a measurable function $f \ge 0$, define $\int f\,d\mu$ as the supremum of integrals of simple functions below it. Three convergence theorems are the working tools.

- **Monotone convergence.** If $0 \le f_1 \le f_2 \le \cdots$ increase to $f$, then $\int f_n\,d\mu \to \int f\,d\mu$.
- **Fatou's lemma.** $\int \liminf f_n \le \liminf \int f_n$ for non-negative $f_n$.
- **Dominated convergence.** If $f_n \to f$ pointwise and $|f_n| \le g$ with $\int g\,d\mu < \infty$, then $\int f_n\,d\mu \to \int f\,d\mu$.

**Probability in this language.** A probability space has $\mu(\Omega) = 1$. A **random variable** is a measurable function $X$ from $\Omega$ to the reals; its distribution is the pushforward measure $P_X(B) = P(X \in B)$, and its expectation is $\int X\,dP$. The **Radon-Nikodym theorem** says that if $\nu$ is absolutely continuous with respect to a ($\sigma$-finite) measure $\mu$, meaning $\mu(A) = 0$ forces $\nu(A) = 0$, then $\nu$ has a density $d\nu/d\mu$ with $\nu(A) = \int_A (d\nu/d\mu)\,d\mu$. This is the origin of probability densities, likelihood ratios, and of the definition of the KL divergence $\int \log(dP/dQ)\,dP$.

**Limits of the theory.**

- **Non-measurable sets** require the axiom of choice. Solovay (1970) showed that, assuming an inaccessible cardinal, there is a model of set theory without full choice in which every set of reals is Lebesgue measurable.
- **Banach-Tarski** (1924): using choice, a solid ball can be cut into finitely many pieces and reassembled by rigid motions into two balls the same size. The pieces cannot be measurable, so no volume contradiction arises.
- **No infinite-dimensional Lebesgue measure.** There is no translation-invariant, locally finite, non-zero measure on an infinite-dimensional Hilbert space. Gaussian measures do exist (the Wiener measure on paths is one), and these replace it.

**Where AI meets it.** The link is real but mostly in the foundations. Statistical learning theory is stated for random variables on probability spaces, and some of its results need measurability conditions on the class of functions being used (a technical point that practitioners rarely meet). Densities and likelihood ratios, the basis of [[bayes]] updating, importance sampling in [[monte-carlo]] and the KL divergence in training, are Radon-Nikodym derivatives. [[stochastic-calculus]] and the models built on it need it directly. The analogy to practice is loose: a working data scientist rarely needs to check measurability, because the sets that arise in practice are measurable.

?? What does the Radon-Nikodym theorem provide?
- A proof that every set has a length.
- *A density relating one measure to another when the second is absolutely continuous with respect to the first.
- A way to avoid the axiom of choice.
- A formula for the area of a circle.
>> It gives the density $d\nu/d\mu$, the general form of probability densities and likelihood ratios.

## 5
**The frontier.**

**Landmark works.** Lebesgue (1902) gave the measure and integral that bear his name. Vitali (1905) showed that not every set can be measured. Kolmogorov (1933) gave probability its measure-theoretic axioms. Solovay (1970) showed that unmeasurable sets cannot be constructed without some form of choice, assuming a large cardinal.

**Open problems in the field.**

- *Finitely additive extensions.* Banach (1923) showed that on the line and plane, length and area extend to a finitely additive, congruence-invariant measure on all sets. Hausdorff (1914) had shown this is impossible in three or more dimensions, which leads to the Banach-Tarski paradox. The detailed structure of such objects is still studied.
- *Measures in infinite dimensions.* Designing useful measures on spaces of functions, surfaces or shapes is hard. Gaussian measures are well understood; measures for non-Gaussian random fields in quantum field theory are only partly constructed (the existence of the Yang-Mills quantum theory in four dimensions is a Millennium Prize problem).
- *Descriptive set theory.* Which definable sets are measurable, and how that depends on large-cardinal axioms, is a developed area with open questions.
- *Optimal transport.* The study of moving one measure onto another at least cost (Kantorovich, and Villani's work) has become a main tool for comparing distributions, with open questions about its efficiency in high dimensions.

**Open problems where it meets AI.** Neal (1996) observed that a wide, randomly initialised network behaves like a Gaussian process, a probability measure on functions, and later work (Lee and colleagues, 2018) made this precise for deep networks. Understanding how training moves that measure, and what survives at finite width, is open. In generative modelling, measures on high-dimensional spaces concentrated on thin surfaces raise questions about what a density even means.

**What is still unknown.** Constructive measures for physical theories in four dimensions, and how best to describe the measures on function space that learning systems define.

?? Which statement matches the Banach-Tarski paradox?
- A ball has no volume.
- *Using the axiom of choice, a ball can be cut into pieces that cannot be measured, and reassembled into two balls.
- Every set has a volume.
- Volume is not preserved by rotations.
>> The pieces are non-measurable, so the result does not conflict with volume being additive on measurable sets.

@@ modelling-cycle
say: Mathematical modelling turns a real problem into equations, solves them, checks the answer against reality, and revises the assumptions if it does not fit.
mixup: A model is not a copy of reality, and a model that fits the data is not thereby true. Every model leaves things out on purpose, so the question is never "is it right?" but "is it good enough for this purpose, and where does it break?"
real: In 1927 Kermack and McKendrick published a model that splits a population into those who can catch a disease, those who are ill and those who have recovered, and that tracks how the groups change. They compared it with records of the plague epidemic in Bombay in 1905 and 1906. Versions of that "SIR" model, with the same cycle of assumptions, equations, tests and revisions, are still used for outbreaks today.

## 1
How long will a cup of coffee take to cool to a drinkable temperature? You could simply wait and see. But if you want to plan, say for a thousand cups in a canteen, you need something you can calculate in advance.

So you simplify. You decide that only a few things matter: the coffee's temperature, the room's temperature, and how fast heat escapes. You ignore the steam, the shape of the cup, the draught from the door. You write down a rule, "the hotter the coffee compared with the room, the faster it cools", and turn it into an equation. You solve it and get a prediction.

Then comes the part that makes it science: you check. You measure a real cup. If the prediction is close, you can trust it a bit more. If it is off, you ask which of your simplifications was too bold, change it, and try again.

That loop is the **modelling cycle**: simplify, write equations, solve, compare with reality, revise. Doctors, engineers and economists all go round it.

?? What is the most important step after solving the equations of a model?
- Publishing the answer.
- *Checking the answer against real measurements.
- Adding more equations.
- Ignoring any disagreements.
>> A solved model is only a claim until it has been compared with what actually happens.

## 2
The **modelling cycle** has these stages, usually visited more than once.

1. **Frame the question.** What decision or prediction is needed, and how accurate must it be?
2. **Make assumptions.** Decide what to include, ignore and hold fixed. This is simplifying on purpose ([[models-idealisation]]).
3. **Build the model.** Turn the assumptions into variables, equations or rules.
4. **Solve it.** By algebra, calculation or computer simulation.
5. **Interpret and test.** Translate the answer back into the real situation and compare it with data or with common sense.
6. **Revise or report.** If it fails, change an assumption and go round again. If it works well enough, say how well, and under what conditions.

**Where you meet it.** Scientists, engineers, economists and public-health analysts all work this way, and school modelling units teach it. A model of a bridge, of a pandemic, of a bank's risk, of a rainfall forecast or of traffic through a junction are all cases.

**What it is not.** It is not "find the formula in a book". Real problems come without a formula, and choosing what to include is half the work. It is also not a way of getting certainty: a good model comes with a stated range of validity and an honest estimate of how wrong it might be.

**How to think about it.** An expert keeps three questions in mind. *What did I leave out?* *What would change if I put it back?* *What would I see if the model were wrong?* A model is a tool for a purpose, so a model that is excellent for one purpose may be useless for another. It is a case of [[models-idealisation]]; small versions of it appear whenever you estimate with stated assumptions.

?? A model of a falling ball ignores air resistance. When is this acceptable?
- Never, since air resistance always exists.
- *When the ball is heavy and slow enough that air resistance is small compared with gravity for the accuracy needed.
- Always, since physics ignores air.
- Only when the ball is light.
>> A simplification is judged against the purpose and the accuracy required, not against reality's full detail.

## 3
**A cooling cup, round the cycle once.** The numbers are made up for illustration, but the steps are real.

**1. Frame.** Predict when the coffee reaches 50 degrees Celsius, which is the temperature the canteen wants to serve at.

**2. Assume.** The room stays at 20 degrees. The coffee is evenly mixed, so it has one temperature $T$. Heat loss is proportional to how much hotter the coffee is than the room. (This is Newton's law of cooling.)

**3. Build.**

$$\frac{dT}{dt} = -k\,(T - 20)$$

where $k$ is a rate per minute that we do not yet know. The solution (see [[ode-basics]]) is $T(t) = 20 + (T_0 - 20)\,e^{-kt}$.

**4. Calibrate and solve.** The coffee starts at $T_0 = 90$. A thermometer reads 62 after 10 minutes. Then $42 = 70\,e^{-10k}$, so $e^{-10k} = 0.6$ and $k = -\ln(0.6)/10 \approx 0.0511$ per minute. Predictions:

| Time (min) | Predicted $T$ |
|---|---|
| 10 | 62.0 (used to fit) |
| 20 | $20 + 70(0.36) = 45.2$ |
| 30 | $20 + 70(0.216) = 35.1$ |

The model says the coffee passes 50 degrees at $t = -\ln(30/70)/0.0511 \approx 16.6$ minutes.

**5. Test.** Now measure again, at a time not used to fit. Suppose a thermometer reads 49 degrees at 20 minutes. The model said 45.2. The error is 3.8 degrees, and the model cooled too fast later on.

**6. Revise.** What assumption failed? Fit $k$ to each interval separately: from 0 to 10 minutes the ratio $(62-20)/(90-20) = 0.6$ gives $k \approx 0.051$. From 10 to 20 minutes the ratio is $(49-20)/(62-20) = 0.69$, which gives $k \approx 0.037$. The rate is not constant: it was higher while the coffee was very hot. A plausible reason is evaporation and steam, which carry off much more heat from a very hot open cup and which the model ignored. Options: add an evaporation term, or use the model only below 60 degrees, where it should fit better. Then collect new data and go round again.

**The lesson.** The model was not "wrong"; it was good in one range and misleading in another. Saying where is part of the answer. Note too that we tested on data the model had not been fitted to: a model that matches the data it was tuned on has shown very little.

?? In the example, why was the 20-minute reading a better test than the 10-minute one?
- It was easier to measure.
- *The 10-minute reading was used to set $k$, so only a later, unused reading can test the model.
- It was a hotter temperature.
- It had a smaller error.
>> Data used to fit the model cannot fairly test it, which is the same reason machine learning keeps a separate test set.

## 4
**Under the hood (specialist).**

**Structure of a model.** A model relates inputs (initial conditions, forcing), parameters (constants such as $k$) and outputs. The types differ.

| Type | Example | Typical tools |
|---|---|---|
| Deterministic, continuous | Newton cooling, population growth | Differential equations |
| Stochastic | Queues, noisy prices | Random processes, [[monte-carlo]] |
| Agent-based | Traffic, disease spread in a city | Simulation of many interacting units |
| Empirical or statistical | A fitted regression | Data, [[generalisation|generalisation]] checks |

**Calibration and validation.** Calibration chooses parameters so the model matches some data. Validation tests it on data not used. Standard practice: hold out a test set, compare candidate models by out-of-sample error or by criteria that penalise complexity (AIC, BIC), and do not report fit on the calibration data as evidence. Cross-validation does this repeatedly.

**Sensitivity and uncertainty analysis.** Vary each input and parameter over its plausible range and record how much the output moves.

- *Local* sensitivity: derivatives at one point, cheap but misleading for non-linear models.
- *Global* sensitivity: vary all inputs together (Sobol indices, Morris screening) to see which uncertainties matter and how they interact.
- *Uncertainty propagation*: sample inputs from their distributions, run the model many times and report a spread, not one number.

**Identifiability.** Different parameter sets may fit the data equally well, so the data cannot pin them down. Early in an epidemic, for example, growth rate is measurable, but separating transmission rate from recovery rate may not be. Reporting a single best value then hides real uncertainty.

**Structural versus parametric uncertainty.** Uncertainty about $k$ is parametric. Uncertainty about whether cooling is linear at all is structural, and is harder: compare structurally different models, or use an ensemble of them, as weather and climate centres do.

**Dimensional analysis** is a cheap check: every equation must balance in units, and combining quantities into dimensionless groups reduces the number of parameters.

**Failure modes.** Overfitting (too many parameters for the data); fitting then validating on the same data; extrapolating beyond the range of the data; false precision (many decimal places on a shaky answer); and answering a different question from the one asked.

**Where AI meets it.** The cycle applies directly to machine learning: framing, assumptions (what the data represent), building, training, testing on held-out data ([[test-set]]), and revising when [[generalisation]] fails, as it often does under shifts in the data. The difference is that a machine-learned model usually has no mechanism built from assumptions about the world, so it fits well inside the range of its data and has no built-in reason to extrapolate sensibly. Hybrid approaches put a learned part inside a mechanistic model, for example learning an unknown term in a differential equation, or train fast learned stand-ins (emulators) for expensive simulators. The analogy is loose in one respect: a neural network's parameters rarely have a physical meaning that can be checked on their own, so the question "which assumption failed?" is harder to ask.

?? What does "structural uncertainty" mean?
- Uncertainty in the size of a parameter.
- *Uncertainty about whether the form of the model itself is right.
- Uncertainty in the measurement units.
- Uncertainty in the solver's speed.
>> Parametric uncertainty concerns values inside a model; structural uncertainty concerns the model's form.

## 5
**The frontier.**

**Landmark works.** Kermack and McKendrick (1927) gave the first widely used epidemic model. Lorenz (1963) found that a simple model of convection is chaotic, which sets a limit to how far any such model can predict. Box (1976) argued that all models are wrong but that some are useful, and that the scientist's job is to judge which wrongness matters. Oreskes, Shrader-Frechette and Belitz (1994) argued in *Science* that numerical models of open natural systems cannot be strictly verified or validated, only confirmed to some degree by evidence. Rackauckas and colleagues (2020) described "universal differential equations", which mix known mechanisms with learned neural-network terms.

**Open problems.**

- *Comparing structurally different models.* Standard statistics works well for models of one form, and less well when the candidates are different in kind, such as a mechanistic model against a machine-learned one.
- *Showing uncertainty honestly.* Decision-makers need ranges, scenarios and a sense of what is not known, but they often ask for a single number. Ways to communicate this that people understand and use well are being studied.
- *Models of complex social and ecological systems.* Where people respond to the model's predictions, the model changes the thing it describes, and past data may not carry over.
- *Climate and health.* Multi-model ensembles are used in climate science and in epidemic forecasting. How to weigh models that share assumptions and errors, and how to judge skill when events are rare, are active questions.
- *Trusting learned components.* How to validate a model with a neural network inside it, and to check that it respects known laws such as conservation of mass or energy, is open.

**What is still unknown.** How to measure the combined effect of many modelling choices on a conclusion, and how to make model-based advice reliably trusted, but not over-trusted, by the people who act on it.

?? What did Lorenz's 1963 work show about prediction?
- That models can never be built.
- *That even a simple, exact model can be chaotic, so small errors in the starting values grow and limit long-range prediction.
- That all models agree.
- That data are never needed.
>> In chaotic systems tiny differences in starting conditions grow quickly, which caps how far ahead any model can be trusted.

@@ open-problems
say: Some simple-sounding questions, such as whether every even number above 2 is a sum of two primes, have resisted proof for centuries.
mixup: A pattern that holds in every case anyone has checked is not a proof. Computers have checked Goldbach's question far beyond what anyone could do by hand, but mathematics needs an argument that covers every case, and other statements that held for enormous ranges have turned out false.
real: In 1742 Christian Goldbach wrote to Leonhard Euler with a guess about sums of primes (at a time when 1 was still counted as a prime), which Euler restated as the claim that every even number above 2 is a sum of two. Nearly three centuries later it is still unproved, though by 2013 computers had checked every even number up to four quintillion (4 followed by 18 zeros) and found no exception.

## 1
Some puzzles are easy to say and hard to solve. Here is one anyone can try. Pick an even number bigger than 2. Can you write it as the sum of two prime numbers, the numbers like 2, 3, 5, 7, 11 that only divide by 1 and themselves?

4 = 2 + 2. 6 = 3 + 3. 8 = 3 + 5. 10 = 3 + 7. 12 = 5 + 7. It keeps working. You can try 100: it is 3 + 97. You can try a number with hundreds of digits, and a computer will find a pair quickly.

So surely it is always true? Nobody has been able to prove it, in nearly three hundred years. The best mathematicians in the world have tried. This is **Goldbach's conjecture**, and it is one of many questions that are simple to state and still open.

Why do such questions exist? Because mathematics is not finished. There are numbers and shapes and patterns that have been explored for thousands of years, and yet sit close to questions that nobody can answer. Knowing where the edge of knowledge lies is part of understanding mathematics, and some of those edges are within reach of a curious school student's understanding, even if not of their proof.

?? Why isn't checking Goldbach's conjecture on a very large number of even numbers enough to prove it?
- Computers make mistakes with large numbers.
- *A proof must cover every even number, and a pattern holding so far can still fail later.
- The conjecture is about odd numbers.
- Checking is against the rules of mathematics.
>> Checking examples builds confidence, but there are infinitely many even numbers, and only an argument covers all of them.

## 2
An **open problem** is a precise question whose answer nobody knows. A **conjecture** is a statement believed true but not proved. A **theorem** is a statement that has been proved. The line between them is firm: there is no "nearly proved".

Some famous ones, with the kind of question each asks.

- **Goldbach's conjecture** (1742): every even number above 2 is a sum of two primes.
- **Twin primes**: are there infinitely many pairs of primes that differ by 2, such as 11 and 13, or 17 and 19?
- **The Riemann hypothesis** (1859): a statement about where certain special numbers lie, which controls how evenly the [[primes]] are spread.
- **P versus NP** (named in the 1970s): if a solution can be checked quickly, can it always be found quickly? This is a question in [[complexity]].
- **The Collatz problem** (1937): take any whole number, halve it if even, and otherwise triple it and add 1. Does every start eventually reach 1?

In 2000 the Clay Mathematics Institute listed seven "Millennium Prize Problems", each with a million-dollar prize, including the Riemann hypothesis and P versus NP. Only one has been solved: the Poincare conjecture, by Grigori Perelman in 2002 and 2003. He declined the prize. A list of 23 problems by Hilbert in 1900 had a similar role earlier, and many have been settled since.

**Why it matters.** Open problems show students how much is unknown, and give mathematicians directions. Attempts on them often produce useful new tools even when the problem stays open. The proof of Fermat's last theorem by Wiles (1994, published 1995), which stood open for over 350 years, brought in techniques that reshaped number theory.

**What they are not.** Open does not mean "no progress". Often there are partial results, such as proofs that the claim holds for almost all numbers, or under an extra assumption. It also does not mean answerable: some open questions may be unprovable from the usual axioms ([[godel-limits]]).

**How to think about it.** An expert asks of any claim: what is the evidence, what has been proved around it, and what would a proof need? To follow it you need the idea of [[proof-direct|proof]] and, for many of the best-known questions, the nature of [[primes]].

?? What is the difference between a conjecture and a theorem?
- A conjecture is always false.
- *A theorem has been proved; a conjecture is believed but not yet proved.
- A theorem is about numbers and a conjecture is not.
- There is no difference.
>> Proof is the dividing line: a theorem has one, a conjecture does not yet.

## 3
**Checking Goldbach by hand.** List each even number from 4 to 30 with all ways to write it as a sum of two primes (smaller prime first).

| $n$ | Prime pairs | Count |
|---|---|---|
| 4 | 2 + 2 | 1 |
| 6 | 3 + 3 | 1 |
| 8 | 3 + 5 | 1 |
| 10 | 3 + 7, 5 + 5 | 2 |
| 12 | 5 + 7 | 1 |
| 14 | 3 + 11, 7 + 7 | 2 |
| 16 | 3 + 13, 5 + 11 | 2 |
| 18 | 5 + 13, 7 + 11 | 2 |
| 20 | 3 + 17, 7 + 13 | 2 |
| 22 | 3 + 19, 5 + 17, 11 + 11 | 3 |
| 24 | 5 + 19, 7 + 17, 11 + 13 | 3 |
| 26 | 3 + 23, 7 + 19, 13 + 13 | 3 |
| 28 | 5 + 23, 11 + 17 | 2 |
| 30 | 7 + 23, 11 + 19, 13 + 17 | 3 |

Every row has at least one pair. The counts tend to grow as $n$ grows, as you would expect since there are more primes to try. For $n = 100$ there are six pairs: 3 + 97, 11 + 89, 17 + 83, 29 + 71, 41 + 59, 47 + 53. This growth is why mathematicians believe the claim: the number of ways rises, so a failure looks less and less likely. But "less and less likely" is not a proof.

**Why checking can mislead.** Look at the expression $n^2 + n + 41$.

- At $n = 0$ it gives 41, at $n = 1$ it gives 43, at $n = 2$ it gives 47, all prime.
- It stays prime for every $n$ from 0 to 39.
- At $n = 40$ it gives $1600 + 40 + 41 = 1681 = 41 \times 41$. Not prime.

Forty successes, then a failure. Another case: Fermat guessed that numbers of the form $2^{2^k} + 1$ are all prime. They are for $k = 0, 1, 2, 3, 4$ (3, 5, 17, 257, 65537). At $k = 5$ the number is $4{,}294{,}967{,}297$, which Euler showed in 1732 equals $641 \times 6{,}700{,}417$.

**The lesson.** Evidence is not proof. Some false claims survive astronomical checks: the Mertens conjecture, a statement about sums of $\pm1$ signs attached to the whole numbers that would have implied the Riemann hypothesis, held for every number anyone could test, and was proved false in 1985 by Odlyzko and te Riele, who showed that a counterexample must exist without producing it.

**What has actually been proved about Goldbach.** Chen (1973) proved that every large enough even number is a prime plus a number that is either prime or a product of two primes. Helfgott (2013) proved the weaker "odd" version: every odd number greater than 5 is a sum of three primes. Computers (Oliveira e Silva and colleagues, 2013) have checked every even number up to $4 \times 10^{18}$.

?? What did the expression $n^2 + n + 41$ show?
- That all primes have this form.
- *That a formula giving primes 40 times in a row can still fail, so checks are not proofs.
- That 41 is the largest prime.
- That Goldbach's conjecture is false.
>> It gives primes for $n$ from 0 to 39, yet $n = 40$ gives $41^2$.

## 4
**Under the hood (specialist).**

**Statuses of the famous problems.**

| Problem | Best known facts |
|---|---|
| Goldbach (even) | Verified to $4 \times 10^{18}$; Chen 1973; the three-prime version for odd numbers proved (Vinogradov 1937 for large, Helfgott 2013 for all odd above 5) |
| Twin primes | Zhang (2013) showed infinitely many pairs of primes differ by less than 70 million; Maynard (2013) and the Polymath project lowered this to 246 |
| Riemann hypothesis | Hardy (1914) showed infinitely many zeros lie on the critical line; checked for the first trillions of zeros (Platt and Trudgian, 2021, up to height about $3 \times 10^{12}$) |
| P versus NP | Cook (1971) and Levin showed NP-complete problems exist; no proof either way; known barriers to natural proof techniques |
| Collatz | Checked for all starting values up to about $2^{68}$; Tao (2019) proved that almost all starting values come down to near-small values, in a precise sense |
| ABC conjecture | A proof was announced by Mochizuki (2012) but is not accepted by most experts, who point to a gap identified by Scholze and Stix (2018); Mochizuki disputes this. The status is contested |

**Methods and their limits.**

- *Sieve methods* count numbers with few prime factors, but hit the "parity barrier", which stops them from proving statements about numbers having exactly two primes. This is why Chen's result stops at "prime or product of two primes".
- *The circle method* (Hardy, Littlewood, Vinogradov) handles sums of three primes and not two, because with two summands the error terms are too large.
- *Analytic and algebraic methods* have been used for the Riemann hypothesis, with a vast family of equivalent statements, and its generalisations have been proved in other settings (Deligne's proof of the Weil conjectures, 1974, for curves and varieties over finite fields).
- *Barriers in complexity.* Results show that three main classes of proof technique cannot, on their own, settle P versus NP: relativising proofs (Baker, Gill, Solovay, 1975), natural proofs (Razborov and Rudich, 1994), and algebrising proofs (Aaronson and Wigderson, 2009).

**Computer-assisted proofs.** The four colour theorem (Appel and Haken, 1976) was proved with a long case analysis by machine. The Kepler conjecture on packing spheres was proved by Hales (announced 1998), and his verification project Flyspeck, completed in 2014 using the proof assistants HOL Light and Isabelle, formally checked it ([[proof-assistants]]).

**Independence.** Some questions may be undecidable from the standard axioms: the continuum hypothesis is ([[cardinality]]). For others, such as P versus NP, no one knows. [[godel-limits]] shows that for any consistent, sufficiently strong system there are true statements it cannot prove; it does not say that any particular famous problem is one of them.

**Where AI meets it.** The link is recent and real, though modest so far. Wagner (2021) used reinforcement learning to find counterexamples to several conjectures in graph theory. FunSearch (Romera-Paredes and colleagues, 2023), which pairs a language model with an automatic evaluator, found larger examples of "cap sets" in dimension 8 than had been known, giving new lower bounds on an extremal problem. AlphaTensor (Fawzi and colleagues, 2022) found new ways to multiply small matrices with fewer steps. In each case the machine found an example and a program verified it, which is the safe way to use it: a counterexample or construction can be checked, while a long machine-written argument needs [[theorem-proving]] and a checker. The analogy is loose in one respect: finding an example is not the same as understanding why it works, and none of the famous problems named above has been solved by AI.

?? Why was the result of Odlyzko and te Riele on the Mertens conjecture a warning about evidence?
- It showed Goldbach is false.
- *The conjecture held for every number tested and was still shown false.
- It was proved by computer to be true.
- It showed that primes are finite.
>> A claim can hold across all feasible checks and still fail beyond them.

## 5
**The frontier.**

**Landmark works.** Green and Tao (2004, published 2008) proved that the primes contain arithmetic progressions of every finite length, such as 3, 5, 7 or 5, 11, 17, 23, 29, a result about structure in the primes that mixes methods from several fields. Zhang (2013) broke through on bounded gaps between primes, and Maynard (2013) simplified and improved the method. Perelman (2002 and 2003) proved the Poincare conjecture. Helfgott (2013) proved the odd Goldbach conjecture.

**Which will fall first?** Nobody knows. Different problems rely on different hopes.

- *New theory.* Some resisted for centuries and then fell to a new idea (Fermat's last theorem, Poincare). The Riemann hypothesis and P versus NP may need a new viewpoint, not an extension of known methods.
- *Computer assistance.* Heavy case checking has succeeded (four colours, Kepler, the 2024 determination of $BB(5)$, a function from [[computability]]), and could for others that reduce to finite checks.
- *Partial results.* Many problems now have long lists of proved partial cases. They often shrink the problem without ending it.

**Debates.**

- *Verification of long proofs.* The proofs of the classification of finite simple groups, the four colour theorem and the claimed proof of the abc conjecture raised the question of when a proof is accepted, which formal checking by [[proof-assistants]] could address.
- *Role of AI.* Whether machine search will contribute to solving a famous problem, or only to lesser ones, is a prediction rather than a fact. Some mathematicians expect AI to produce useful lemmas and examples; others doubt that it will find the missing idea.
- *Independence.* Whether any of the famous open problems is independent of the usual axioms. For the Riemann hypothesis most experts expect a proof or disproof from within the usual axioms, but that is an expectation, not a theorem.

**What is still unknown.** Almost everything on the list, and in particular what kind of idea, human or machine, will settle the best-known problems.

?? Which statement about the famous open problems is accurate?
- All seven Millennium Problems have been solved.
- *Only one Millennium Problem, the Poincare conjecture, has been solved, and nobody can say which will fall next.
- AI has solved the Riemann hypothesis.
- P versus NP was settled in 2000.
>> Perelman's proof of the Poincare conjecture is the only solved one, and the rest remain open.

@@ proof-assistants
say: A proof assistant is a program in which a proof is written in a strict language and the computer checks every step, so a mistake in the reasoning cannot slip through, provided the small checking core and the statement itself are right.
mixup: A proof assistant does not prove things on its own, and "the computer checked it" does not mean the statement means what you hoped. The machine checks that the steps follow the rules for the statement as written, and a wrongly stated theorem can be perfectly proved.
real: In December 2020 the mathematician Peter Scholze asked whether a technical theorem at the centre of a new theory he was developing, one he found hard to be fully sure of, could be checked by computer. A team led by Johan Commelin formalised it in the Lean proof assistant, finishing in 2022, and the theorem held. It was one of the first times that a leading research proof was verified by a community of volunteers working with a machine.

## 1
Think of a very strict referee in a game. A human referee might miss a foul, or be swayed by the crowd. This one is a machine that knows the rulebook completely, and nothing else. Every move you make must be named, and the referee checks that it is allowed. It does not understand why the move is clever. It only checks it against the rules, and it never gets tired.

A **proof assistant** is that referee for mathematics. You write a proof in a strict language, one small step after another. The program checks each step against the rules of logic. If every step passes, the proof is accepted. If a single step is wrong, it is flagged, and the fault cannot hide behind clever words or a long page.

You do not need to trust the person who wrote the proof, or even the program that helped you write it. You only need to trust the small referee at the heart, which is short enough for experts to read and agree on.

?? What does a proof assistant do with each step of a proof?
- It invents the next step.
- *It checks the step against the rules of logic.
- It guesses whether it is true.
- It skips steps it finds boring.
>> The core of the program accepts only steps that follow the rules, so errors cannot slip through.

## 2
A **proof assistant** (or interactive theorem prover) is software in which mathematics is written in a formal language and every step of every proof is checked by a small program called the **kernel**. Well-known systems include Lean, Rocq (formerly Coq), Isabelle and HOL Light.

**How it works in outline.** You state a theorem in the formal language. You then build a proof, often with the system showing you the goal that remains to be shown after each step. Tools called tactics do routine steps for you, but they only produce proof steps, which the kernel then checks. In the end, the kernel either accepts the finished proof or rejects it.

**The trust story.** A human reader of a long proof can miss an error; many published proofs have had gaps found later. Here the chain of trust is short: the kernel (from a few hundred lines in the smallest systems to some thousands in the largest), the axioms the system is built on, and the statement you wrote. This is the idea behind the name "de Bruijn criterion": make the checker small enough to be inspected. Tactics, search tools and even a machine-learning model can be wrong without harm, because everything they produce is rechecked.

**Why it matters.** Mathematicians now use tools such as Lean to check proofs line by line, and some large results have been formally verified. The same technology is used to verify software and hardware ([[verification]]), where a bug can be costly. It also gives an exact yes-or-no answer to "is this proof right?", which is useful for training AI systems ([[rl-verifiable]]).

**What it is not.** It is not a search engine for answers, and not a replacement for mathematical insight. It does not prove that your *statement* is the one you meant. If you define a concept wrongly, the machine will happily prove facts about the wrong thing.

**How to think about it.** An expert thinks of a proof assistant as a very exact spell-checker for reasoning: it works inside a [[formal-systems|formal system]] and checks the chain of steps of a [[proof-direct|proof]]. Automated proof search ([[theorem-proving]]) can propose steps, and the assistant decides whether they count.

?? What can go wrong even when a proof assistant accepts a proof?
- The kernel might skip a step.
- *The theorem as stated might not mean what the author intended.
- The proof might be too short.
- The computer might not understand logic.
>> The checker verifies the proof of the statement as written, not that the statement captures the idea you had in mind.

## 3
**A proof by induction, in plain steps and then in Lean.** Claim: for every whole number $n$, $0 + n = n$. This may look obvious, but addition on the whole numbers is usually defined by recursion on the second argument: $a + 0 = a$ and $a + (k+1) = (a + k) + 1$. So "$0 + n = n$" is not true by definition; it needs a proof, by induction on $n$ ([[math-induction]]).

**Base case, $n = 0$.** We need $0 + 0 = 0$. This is the first defining equation with $a = 0$.

**Step, from $k$ to $k + 1$.** Assume $0 + k = k$ (the induction hypothesis). Then
$$0 + (k+1) = (0 + k) + 1 = k + 1,$$
where the first equality is the second defining equation and the second uses the hypothesis.

Done. Written for a proof assistant:

```lean
theorem zero_add_ex (n : Nat) : 0 + n = n := by
  induction n with
  | zero => rfl            -- base case: 0 + 0 = 0 holds by definition
  | succ k ih => omega     -- step: show 0 + (k+1) = k+1 (ih : 0 + k = k is in context)
```

Treat this as a sketch: it has not been run for this page. It is the shape of proof Lean accepts, and `omega` should close the step on its own, even without using `ih`. If your version of Lean objects, `exact Nat.zero_add n` proves the whole theorem in one line.

At each stage, Lean shows the open goals and the facts available, and it reports an error if a tactic fails. The word `rfl` asks Lean to check that both sides are equal by computing; `omega` is a tactic that settles linear arithmetic over whole numbers, and it produces a proof term that the kernel checks. If you wrote `sorry` instead, Lean would accept the file but warn that the proof is incomplete.

**What the kernel actually checks.** The finished proof is a term (a structured object, like a program), and the kernel checks that the term has exactly the type that states the theorem. This works because of a correspondence between proofs and programs: a proof of "A implies B" is a function turning any proof of A into a proof of B (the Curry-Howard correspondence).

**A misstated theorem.** Suppose you intended to prove that division always undoes multiplication, and wrote `(a * b) / b = a` for natural numbers. Lean's division by zero gives 0, so with $b = 0$ the claim is false for $a = 1$: $(1 \cdot 0)/0 = 0 \ne 1$. You must add the hypothesis `b ≠ 0`. Lean forces this to be discovered; a careless human proof could skip it. The check applies to what you wrote, so choices in the definitions matter.

?? Why does the proof that $0 + n = n$ need induction?
- Because $n$ might be negative.
- *Because addition is defined by recursion on the second argument, so the equation is not true by definition.
- Because Lean cannot add zero.
- Because the statement is false.
>> The defining equations fix $a + 0$ and $a + (k+1)$, so the case $0 + n$ must be built up step by step.

## 4
**Under the hood (specialist).**

**Logical foundations.** Different systems check proofs in different underlying logics.

| System | Foundation | Notable use |
|---|---|---|
| Lean 4 | Dependent type theory with a small kernel | Mathlib, a large library of mathematics; the Liquid Tensor Experiment |
| Rocq (Coq) | Dependent type theory (calculus of inductive constructions) | Four colour theorem (Gonthier), Feit-Thompson odd order theorem, CompCert verified compiler |
| Isabelle/HOL | Higher-order logic | The seL4 operating-system kernel proof, Flyspeck parts; Sledgehammer calls external provers |
| HOL Light | Higher-order logic, very small kernel | Hales's Kepler conjecture verification |

**The LCF architecture.** Following Milner's LCF system (1970s), a theorem is a value of a protected type that only the kernel can build, so any proof, however it was found, has passed through the kernel. This is how a small trusted core stays small while large, untrusted automation sits around it.

**What you still trust.** The kernel's implementation, the axioms (Lean's include propositional extensionality, quotients and a form of choice, and you can ask `#print axioms` to list which a given theorem depends on), the compiler and hardware running the checker, and above all the **statement and definitions**. The formal text should be read by experts for fidelity. Features such as `sorry` (an unproved gap) and `native_decide` (trusting compiled code to evaluate a claim) are flagged, because they widen what is trusted.

**Scale.** The proof of the odd-order theorem of Feit and Thompson (1963, over 250 pages on paper) was checked in Coq by Gonthier and colleagues (completed in 2012, reported in 2013). The Kepler conjecture was proved by Hales and Ferguson; the Flyspeck project completed its formal verification in 2014. Mathlib has grown to hundreds of thousands of theorems built up in layers, and maintaining a library as definitions change is a major effort, so it is a kind of software engineering.

**Hardware and software.** The seL4 microkernel (Klein and colleagues, 2009) has a machine-checked proof that its code matches its specification. The CompCert C compiler (Leroy) has a checked proof that compiled code behaves like the source. These show the practical value for [[verification]].

**Where AI meets it.** The link is concrete.

- A proof checker gives an exact reward: correct or not. This makes formal proofs well suited to reinforcement learning on mathematics ([[rl-verifiable]]), because there is no argument about whether an answer is right.
- Language models have been trained to propose formal proof steps (Polu and Sutskever, 2020, with a system called GPT-f), to retrieve useful lemmas (LeanDojo, Yang and colleagues, 2023) and to turn a rough proof outline into formal steps (Jiang and colleagues, 2022). In July 2024 DeepMind reported that AlphaProof, working with AlphaGeometry 2, solved four of the six problems at that year's International Mathematical Olympiad, scoring 28 of 42 points, the level of a silver medal; AlphaProof wrote its proofs in Lean, where the kernel checked them.
- This is the safe division of labour: the model may guess freely, and the kernel rejects anything wrong ([[theorem-proving]]).

The analogy is loose in one place. The kernel guarantees that a proof matches a statement, not that the statement is the interesting one. A model could produce correct proofs of statements that mean something other than intended, and the burden of checking this falls back on people. Turning informal mathematics into formal statements (autoformalisation) is itself done by language models, and is itself unchecked.

?? What is the role of the kernel in a proof assistant built in the LCF style?
- It searches for proofs.
- *It is the only code that can create a theorem, so every proof passes through it.
- It explains proofs to readers.
- It translates between languages.
>> Making the kernel small and the only source of theorems means everything else can be untrusted without risk.

## 5
**The frontier.**

**Landmark works.** Gonthier (completed 2005, published 2008) formally verified the four colour theorem in Coq, and Gonthier and colleagues (2013) the Feit-Thompson theorem. Hales and colleagues (2017) published the completed Flyspeck formal proof of the Kepler conjecture. Klein and colleagues (2009) verified the seL4 kernel. The Lean community finished the Liquid Tensor Experiment in 2022, after Scholze's challenge. DeepMind's AlphaProof (2024) showed a machine reaching olympiad-medal level in formal proofs.

**Open problems and active debates.**

- *How much of mathematics can be checked this way?* Basic algebra, analysis and number theory are now well covered; much of modern research mathematics lacks the needed definitions in the libraries. Whether the gap will close in years or decades is contested. Buzzard's project, started in 2024, to formalise a proof of Fermat's last theorem in Lean is a test case.
- *Is it worth it?* Some mathematicians see formalisation as a means of certainty and of building a shared, searchable library of knowledge. Others see it as costly bookkeeping that adds little to understanding, and note that few mathematical results are in doubt for lack of checking. Both views have supporters.
- *Fidelity of statements.* How to be sure that a formal definition captures the intended concept. Review by experts is the current answer; better tools are wanted.
- *Autoformalisation.* Can a model reliably translate a paper into formal text? Early systems manage short statements and fail on long arguments. Without it, the formal library stays hand-built.
- *Readable proofs.* Formal proofs can be correct but opaque. Tools that explain or summarise them are under study.
- *AI and trust.* Whether machine-found proofs of open problems, if they come, can be trusted, and how people will learn from proofs they did not find. If the kernel accepts the proof, the correctness question is settled, but the question of understanding is not.
- *Cost of rigour.* Can formalising be made cheap enough that researchers write formal and informal versions together?

**What is still unknown.** How far the checkable part of mathematics will extend, and whether machine proof-finding will turn from solving contest problems to advancing research.

?? What does a proof assistant NOT guarantee?
- That every step follows the rules of logic.
- That no step has been skipped.
- *That the formal statement captures what the author meant to prove.
- That the kernel has checked the proof term.
>> The machine checks the proof of the statement as written; whether it matches the intended idea is a human judgement.
