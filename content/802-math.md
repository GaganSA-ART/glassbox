@@ permutations-combinations
say: Counting orders gives factorials, and counting choices where order does not matter divides by the ways to reorder them.
mixup: People mix up permutations and combinations. If the order of the chosen things matters (a podium of gold, silver, bronze), you count permutations; if only the group matters (a committee), you divide by the number of ways to shuffle the group.
real: When the UK National Lotto moved from 49 to 59 balls in October 2015, the chance of matching all six numbers fell from 1 in 13,983,816 to 1 in 45,057,474. Both figures come from counting the ways to choose 6 balls from 49 or from 59, with no regard to order.

## 1
You are putting three photos on a shelf and you have ten to pick from. How many different shelves could you make?

For the first slot you have 10 choices. Whatever you pick, 9 are left for the second slot, and 8 for the third. Each choice multiplies the number of shelves, so you get 10 times 9 times 8, which is 720 different shelves.

Now change the question. You just want to pick three photos to take on a trip, and you do not care how they are arranged. Every group of three photos can be shelved in several orders: three photos can be lined up in 3 times 2 times 1, which is 6 ways. So the 720 shelves count each group six times over. The number of groups is 720 divided by 6, which is 120.

That is the whole idea. You count the ordered ways by multiplying choices, then, if order does not matter, you divide by the number of ways each group can be reordered. The first count is called **permutations**, the second **combinations**.

?? You pick 3 photos from 10 for a trip, and the order does not matter. Why divide the 720 ordered ways by 6?
- Because 6 of the photos are bad.
- *Each group of three has been counted 6 times, once for each order it can be arranged in.
- Because you can only carry 6 photos.
- Because 720 is too large to be correct.
>> Dividing by 6 removes the repeats, leaving one count for each group.

## 2
**Factorial.** For a whole number $n$, $n!$ ("n factorial") means $n \times (n-1) \times \dots \times 2 \times 1$, and $0!$ is defined as 1. It counts the ways to put $n$ different things in a row. Five books can stand on a shelf in $5! = 120$ orders.

**Permutations.** The number of ways to line up $k$ things chosen from $n$ different things is

$$P(n,k) = \frac{n!}{(n-k)!} = n(n-1)\cdots(n-k+1).$$

**Combinations.** The number of ways to choose a group of $k$ from $n$, with order ignored, is

$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}.$$

The $k!$ in the bottom is the "ways to reorder the group" that we divide out. Read $\binom{n}{k}$ as "n choose k".

**Why it matters.** Counting is how you work out chances when outcomes are equally likely ([[probability]]), how many passwords exist, and how big a search can get. Every counting problem is really about the members of a set ([[sets-basics]]): you are asking how many arrangements are in the set.

**What it is not.** It is not a list of the arrangements, and it is not about chance by itself. It only tells you how many there are.

**How to think about it.** Experts ask two questions in order. First: is a position or role attached to each chosen thing? Then order matters. Second: can the same thing be used twice? With repeats, you multiply the same number each time (an 8-character password from 62 letters and digits has $62^8$ possibilities, about 218 trillion). The idea feeds straight into the [[pigeonhole]] principle and [[binomial-coefficients]].

?? A club picks a president, a secretary and a treasurer from 8 members, all different people. Which is the right count?
- $\binom{8}{3}$, because we choose 3 people.
- *$8 \times 7 \times 6$, because the three roles make the order matter.
- $8^3$, because people may hold two roles.
- $8 \times 3$, because there are 3 jobs.
>> Different roles mean that swapping two people gives a different outcome, so order matters and we count permutations.

## 3
**Worked example 1: lining up.** Five runners finish a race. How many different finishing orders are there, and how many ways to award gold, silver and bronze?

- All five in order: $5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$.
- Just the podium: $5 \times 4 \times 3 = 60$. Check with the formula: $\frac{5!}{2!} = \frac{120}{2} = 60$.

The bottom factor $2!$ is there because the two runners left off the podium can be in either order, and we do not care.

**Worked example 2: choosing a team.** From 5 runners, pick a relay squad of 3, with no roles.

$$\binom{5}{3} = \frac{5!}{3!\,2!} = \frac{120}{6 \times 2} = 10.$$

Check it by listing, calling the runners A to E: ABC, ABD, ABE, ACD, ACE, ADE, BCD, BCE, BDE, CDE. That is 10 groups. Also note that choosing 3 to include is the same as choosing 2 to leave out: $\binom{5}{3} = \binom{5}{2} = 10$. In general $\binom{n}{k} = \binom{n}{n-k}$.

**Worked example 3: the lottery.** A lottery draws 6 balls from 49. The order the balls come out does not matter, so

$$\binom{49}{6} = \frac{49 \times 48 \times 47 \times 46 \times 45 \times 44}{6!} = \frac{10{,}068{,}347{,}520}{720} = 13{,}983{,}816.$$

Your single ticket has a chance of 1 in 13,983,816. With 59 balls the count is $\binom{59}{6} = 45{,}057{,}474$.

**Worked example 4: cards.** A five-card poker hand from 52 cards: $\binom{52}{5} = 2{,}598{,}960$. How many of those are four of a kind? Choose the rank (13 ways), take all four cards of it (1 way), then pick any one of the other 48 cards: $13 \times 48 = 624$ hands. The chance is $624 / 2{,}598{,}960$, about 0.00024, or roughly 1 in 4,165.

**Common slip.** Do not use combinations when roles differ, and do not use permutations when only the group matters. Ask yourself: if I swap two chosen items, do I get a different outcome?

?? How many different 3-person committees can be formed from 6 people, order ignored?
- 120
- 216
- *20
- 18
>> $\binom{6}{3} = \frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20$.

## 4
**Under the hood (specialist).**

**Definitions and the two rules.** Counting rests on two rules. The **product rule**: if a task has two independent stages with $a$ and $b$ options, there are $ab$ outcomes. The **sum rule**: if cases are disjoint, add their counts. Permutations come from the product rule; combinations come from a double count. Count ordered selections of $k$ from $n$ in two ways, as $\binom{n}{k} \cdot k!$ (choose the group, then order it) and as $n!/(n-k)!$ (fill the slots in turn), then equate.

**Repeats and multisets.** If some objects are identical, divide by the factorial of each repeat count. The word MISSISSIPPI has 11 letters with M once, I four times, S four times, P twice, so it has $\frac{11!}{1!\,4!\,4!\,2!} = 34{,}650$ distinct arrangements. Choosing $k$ items from $n$ types with repetition allowed and order ignored gives $\binom{n+k-1}{k}$ (the "stars and bars" count).

**Inclusion and exclusion.** To count items with at least one of several properties, add the single counts, subtract the pairs, add the triples, and so on. A classic use is derangements: the number of ways to put $n$ letters into $n$ envelopes with none correct is $n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}$, which is about $n!/e$. For $n = 4$ it is 9.

**Growth.** Factorials grow faster than any exponential. Stirling's approximation, $n! \approx \sqrt{2\pi n}\,(n/e)^n$, has relative error that shrinks as $n$ grows (about 1% already at $n=8$). A travelling salesperson with 20 cities has $19!/2 \approx 6 \times 10^{16}$ distinct tours, which is why brute-force listing is hopeless.

**Algorithms.** Generating all permutations or combinations in a systematic order (Heap's algorithm, lexicographic successor, Gray-code-like orders) is standard; Python offers `itertools.permutations` and `itertools.combinations`, and `math.comb` and `math.perm` for counts. Counts use big integers, so they are exact. Floating point loses accuracy long before $n$ is large, so compute $\binom{n}{k}$ by multiplying and dividing in an order that keeps values integers.

**Hardness.** Counting is not always easy. The number of perfect matchings in a bipartite graph equals the permanent of its adjacency matrix, and Valiant showed in 1979 that computing the permanent is #P-complete, so exact counting of that kind is believed to need super-polynomial time ([[complexity]]).

**Where AI meets it.** Counting explains why [[search-limits]] bite: a game or planning problem with many moves per step has a branching count that multiplies at each level, which is the product rule at work. The link is about sizes, not about learning. When people say that the number of possible chess games or Go positions is astronomically large, they are quoting counts built the same way as the ones above.

?? Why does MISSISSIPPI have fewer than $11!$ distinct arrangements?
- Because the word has too many vowels.
- *Swapping identical letters gives the same word, so the repeats must be divided out.
- Because factorials only work for words of ten letters or fewer.
- Because the sum rule removes capital letters.
>> Identical letters can be swapped without changing the arrangement, so we divide by $4!\,4!\,2!$.

## 5
**The frontier (researcher).**

**Open problems.** Exact counting is a research field of its own. Computing the permanent is #P-complete (Valiant, 1979), yet Jerrum, Sinclair and Vigoda (2004) gave a randomised polynomial-time algorithm that approximates the permanent of a matrix with non-negative entries, a landmark that turned approximate counting into a toolkit. Which counting problems can be approximated quickly, and which cannot, is still being mapped out. Counting the number of independent sets, colourings or states of a physical lattice model ties the question to statistical physics, where phase transitions in the model line up with the point at which approximate counting becomes hard.

**Methods under development.** Analytic combinatorics (Flajolet and Sedgewick, 2009) reads off the growth of a count from the singularities of a generating function. Markov chain Monte Carlo and sequential importance sampling estimate counts that cannot be enumerated. Decision-diagram and knowledge-compilation methods count solutions of constraint problems by building compact structures, which matters in chemistry (counting molecular isomers), networks (counting reliable paths) and scheduling.

**Landmark works.**

- Knuth, *The Art of Computer Programming, Volume 4A: Combinatorial Algorithms* (2011), is the standard reference for generating and counting arrangements.
- Valiant (1979) proved the permanent is #P-complete.
- Jerrum, Sinclair and Vigoda (2004) found the approximation algorithm just described.

**Meeting with AI.** Machine learning is now applied to counting and search problems: learned heuristics prune enormous spaces of arrangements, and language models are tested on combinatorics problems. How well a model can count exactly, rather than recall patterns, remains a measured weakness, and how to combine learned guesses with exact counting certificates is open.

**Still unknown.** Whether every counting problem with an efficient approximation scheme also has a practical one, how to count structures in very large networks exactly, and how learned methods should be trusted when a count needs a proof.

?? What did Valiant (1979) show about the permanent of a matrix?
- That it can always be computed quickly.
- *That computing it exactly is #P-complete, so it is believed to be intractable in general.
- That it is always equal to the determinant.
- That it only exists for square matrices of size at most 10.
>> It is a counting problem as hard as any in the class #P, which is why exact counting of this kind is believed to be hard.

@@ pigeonhole
say: If you put more objects than boxes, some box must hold at least two, which proves surprising facts without finding which box.
mixup: The pigeonhole principle does not tell you which box holds the extra object, only that one must. It proves that something exists, not where it is.
real: The principle is often named after Peter Gustav Lejeune Dirichlet, who used it in number theory in the 1830s. In German it is still called the drawer principle (Schubfachprinzip). Modern cryptography leans on it every day: a hash function maps unlimited inputs to a fixed number of outputs, so some different inputs must share an output, and security depends on those collisions being impossible to find in practice.

## 1
Imagine a post office with 10 pigeonholes and 11 letters. You do not know which letter goes in which hole, and you have not looked. Can you say anything for certain?

You can. Put the letters in one by one. After 10 letters you could have one in every hole. The eleventh letter has nowhere new to go, so it lands in a hole that is already taken. At least one hole holds two letters. You proved this without opening a single hole.

Try it on people. In any group of 13, at least two were born in the same month, because there are only 12 months and 13 people. You do not know who or which month. You only know that it happens.

The idea sounds almost too simple to matter, but it proves real facts again and again. It is called the **pigeonhole principle**.

?? A shelf has 4 slots and you must place 5 books into them, any number per slot. What must be true?
- Every slot is full.
- *Some slot holds at least two books.
- Exactly one slot is empty.
- Nothing can be said.
>> There are more books than slots, so by the pigeonhole principle some slot must be shared.

## 2
**Statement.** If $n$ objects are placed into $m$ boxes and $n > m$, then some box contains at least two objects.

**Stronger form.** If $n$ objects go into $m$ boxes, some box holds at least $\lceil n/m \rceil$ objects, where $\lceil x \rceil$ rounds up to the next whole number. With 25 students and 12 months, some month holds at least $\lceil 25/12 \rceil = 3$ birthdays.

**Why it matters.** It is the simplest counting argument ([[permutations-combinations]]) and it proves **existence** without construction. In computing it explains why any [[crypto|hash function]] must have collisions, and why no compression method can shrink every file: there are fewer short files than long ones.

**What it is not.** It does not say the objects are spread evenly, and it gives no way to find the crowded box. It also does not say anything about chance. It is a certainty, true for every possible arrangement.

**How to think about it.** The art lies in choosing what counts as the boxes and the objects. Experts ask: what are my items, what are my categories, and can I show there are more items than categories? A clever choice of boxes (for example, remainders when dividing by $n$) turns a fact about numbers into a counting fact. It builds on counting and leads to results about patterns that must appear in any large enough structure.

?? Which choice of boxes proves that among any 6 whole numbers, two have the same remainder when divided by 5?
- Boxes labelled by the size of the number.
- *Boxes labelled by the remainders 0, 1, 2, 3, 4.
- Boxes labelled by whether the number is even.
- Boxes labelled by the number of digits.
>> There are 5 possible remainders and 6 numbers, so two numbers fall in the same remainder box.

## 3
**Example 1: handshakes.** At a party of $n \geq 2$ people, some pairs shake hands. Show two people shook the same number of hands.

Each person's count is a whole number from 0 to $n-1$. That sounds like $n$ boxes for $n$ people, which is not enough. But the counts 0 and $n-1$ cannot both occur: a person with $n-1$ handshakes shook everyone's hand, so nobody has 0. Therefore only $n-1$ counts are possible for $n$ people. By pigeonhole, two people share a count.

**Example 2: remainders.** Take any 5 whole numbers, say 17, 42, 8, 91, 33. Divide each by 4 and look at the remainders: 1, 2, 0, 3, 1. There are only 4 remainder boxes (0, 1, 2, 3) and 5 numbers, so two numbers share a box. Here 17 and 33 do (both leave 1). Their difference, 16, is divisible by 4. In general, among any $n+1$ whole numbers, two differ by a multiple of $n$.

**Example 3: points in a square.** Place 5 points anywhere inside a square of side 2. Show two are at distance at most $\sqrt{2}$. Cut the square into 4 smaller squares of side 1. Five points, four squares, so two points lie in one small square. The longest distance inside a unit square is its diagonal, $\sqrt{2}$, so those two are at most $\sqrt{2} \approx 1.414$ apart.

**Example 4: birthdays.** Pigeonhole gives certainty only at 367 people (365 days plus 29 February). But the chance becomes more than half at just 23 people. For 23 people, the chance that all birthdays differ is $\frac{365}{365} \cdot \frac{364}{365} \cdots \frac{343}{365} \approx 0.4927$, so a shared birthday has probability about 0.507. Certainty and likelihood are different questions.

?? How many people guarantee that two share a birthday, ignoring 29 February?
- 23
- 183
- *366
- 365
>> With 365 possible birthdays you need 366 people to be certain of a repeat.

## 4
**Under the hood (specialist).**

**Formal statements.** Finite form: there is no injective function from a set of $n$ elements to a set of $m < n$ elements. Generalised: if $f: X \to Y$ with $|X| = n$, $|Y| = m$, some fibre $f^{-1}(y)$ has at least $\lceil n/m \rceil$ elements. For infinite sets the principle fails in the naive form: the map $n \mapsto n+1$ on the whole numbers is injective into a proper subset. This is a feature, not a bug, and Dedekind used it as a definition of "infinite".

**Dirichlet's approximation theorem.** For any real number $\alpha$ and any positive integer $N$, there are integers $p$ and $q$ with $1 \le q \le N$ and $|q\alpha - p| < \frac{1}{N}$. Proof: look at the $N+1$ fractional parts $\{0\}, \{\alpha\}, \dots, \{N\alpha\}$ in $[0,1)$, and cut $[0,1)$ into $N$ equal intervals. Two fractional parts land in the same interval, and their difference gives the claim. It follows that an irrational $\alpha$ has infinitely many fractions $p/q$ with $|\alpha - p/q| < 1/q^2$.

**Erdős and Szekeres (1935).** Any sequence of $n^2 + 1$ distinct real numbers contains an increasing subsequence of length $n+1$ or a decreasing one of length $n+1$. Proof: give each term the pair (length of longest increasing run ending there, length of longest decreasing run ending there). If both stayed at most $n$ there would be at most $n^2$ pairs, but $n^2+1$ terms, and distinct terms cannot share a pair.

**Ramsey theory.** Pigeonhole is the first step of Ramsey theory: with 6 people, either 3 know each other or 3 are strangers (Ramsey number $R(3,3) = 6$). Beyond the smallest cases, Ramsey numbers are very hard: $R(5,5)$ is known only to lie between 43 and 46 (the lower bound is due to Exoo in 1989, and the upper bound of 46 was proved by Angeltveit and McKay in 2024).

**Hashing.** A hash with $b$ output bits has $2^b$ outputs. By pigeonhole, any set of $2^b + 1$ inputs contains a collision. A birthday-style argument shows you expect a collision after about $2^{b/2}$ random inputs, which is why 256-bit hashes give about 128 bits of collision security, and why 64-bit hashes are not safe against deliberate search.

**Where AI meets it.** Three real links. First, [[crypto|hash functions]] used for deduplication and fingerprinting in data pipelines must tolerate collisions; the pigeonhole bound tells you collisions exist, and the birthday bound tells you how many items you can hash before expecting one ([[dedup]]). Second, any model with a fixed-size embedding or hash-bucketed features (the "hashing trick") maps many inputs to few slots, so collisions are guaranteed. Third, compression arguments for models rely on counting: there are far fewer short programs than long ones. The link is a counting fact, not a learning one.

?? In the Dirichlet argument, what plays the role of the pigeons and the holes?
- The pigeons are the integers and the holes are the primes.
- *The pigeons are the $N+1$ fractional parts and the holes are $N$ equal subintervals of $[0,1)$.
- The pigeons are the circles and the holes are the squares.
- The pigeons are the prime factors and the holes are the digits.
>> There are $N+1$ numbers and only $N$ intervals, so two numbers share an interval.

## 5
**The frontier (researcher).**

**Open problems.** The quantitative side is where the field is alive. Exactly how many objects force a repeat, a pattern or a structure is the central question of extremal combinatorics and Ramsey theory. The classical Ramsey numbers $R(k,k)$ are known only for $k \le 4$; for $R(5,5)$ only a narrow range is established, and bounds for large $k$ moved only slowly for decades before a recent improvement in the exponent of the upper bound by Campos, Griffiths, Morris and Sahasrabudhe (2023). Exact values for even small cases are out of reach of brute force, which would have to search enormous spaces ([[permutations-combinations]]).

**Pigeonhole in computing.** Proof-complexity researchers study how long a proof of the pigeonhole principle must be in weak proof systems. Haken (1985) showed that resolution proofs of the principle (for $n+1$ pigeons into $n$ holes, written as a logical formula) need exponential size. That says something sharp about how hard it can be for a mechanical prover to find "obvious" counting arguments, which touches on [[theorem-proving]].

**Cryptography.** Finding collisions in widely used hashes shows where counting meets practice: the first known collision for SHA-1 was published by a team from CWI and Google in 2017. Collisions always exist by pigeonhole; the achievement was finding one.

**Landmark works.**

- Erdős and Szekeres (1935) on monotone subsequences, a founding paper of Ramsey-type combinatorics.
- Ramsey (1930), "On a problem of formal logic", the starting point of Ramsey theory.
- Haken (1985), "The intractability of resolution", on pigeonhole proofs.

**Meeting with AI.** Learned methods now help find extremal examples (for instance, search heuristics that discover new constructions for combinatorial bounds), but certifying a bound still needs a proof, and checking proofs of pigeonhole-style statements is a test case for automated reasoning.

**Still unknown.** Exact Ramsey numbers beyond the first few, tight growth rates, and whether feasible proof systems can capture counting arguments efficiently.

?? What is true of the pigeonhole principle and hash functions?
- It proves hash collisions can be avoided.
- *It proves collisions must exist, but not how to find one.
- It proves every collision is easy to find.
- It only applies to hashes that use 32 bits.
>> There are more possible inputs than outputs, so collisions exist, but finding one can still be very hard.

@@ binomial-coefficients
say: The numbers in Pascal's triangle count the ways to choose k things from n, and they are also the coefficients when a bracket is raised to a power.
mixup: The two meanings are not a coincidence, and the triangle is not Pascal's own invention. When you expand $(x+y)^n$, each term comes from choosing which brackets give an $x$, and that is a counting problem. The triangle was known in India, Persia and China centuries before Pascal wrote about it in 1654.
real: Blaise Pascal wrote his treatise on the arithmetical triangle in 1654 (printed in 1665) and used it to solve the problem of the points, how to split a stake fairly when a game of chance is stopped early, in correspondence with Pierre de Fermat. The same triangle appears in the work of Yang Hui in 13th-century China, who credits an earlier writer, Jia Xian.

## 1
Build a triangle of numbers. Put a 1 at the top. Each number below is the sum of the two numbers above it, and the edges are always 1.

```
        1
       1 1
      1 2 1
     1 3 3 1
    1 4 6 4 1
   1 5 10 10 5 1
```

Now ask a question. Four friends, and you pick 2 for a game. How many pairs are possible? Look at the row that begins 1, 4 and go to the third entry: it is 6. The pairs are AB, AC, AD, BC, BD, CD, six of them.

The triangle is a lookup table for choices. Row $n$, entry $k$ (counting from 0) tells you how many ways to choose $k$ things from $n$. The same numbers show up when you multiply out a bracket such as $(x+y)$ times itself four times: the result begins $x^4 + 4x^3y + 6x^2y^2 + \dots$, and the 1, 4, 6 are the same row. This is the **binomial coefficient** story.

?? In the triangle above, how many ways are there to choose 2 things from 5?
- 5
- *10
- 15
- 20
>> Row 5 reads 1, 5, 10, 10, 5, 1, and the entry for choosing 2 is 10.

## 2
**Definition.** For whole numbers $0 \le k \le n$, the binomial coefficient is

$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!},$$

the number of ways to choose $k$ items from $n$ when order does not matter ([[permutations-combinations]]).

**Pascal's rule.** $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$. Why: single out one item. Either it is in your chosen group (choose the other $k-1$ from the remaining $n-1$) or it is not (choose all $k$ from the remaining $n-1$). The triangle is just this rule written out.

**The binomial theorem.** For any whole number $n \ge 0$,

$$(x+y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k.$$

Why: expanding $n$ brackets, each term picks either $x$ or $y$ from every bracket. The terms with exactly $k$ picks of $y$ number $\binom{n}{k}$, because that is the number of ways to choose which $k$ brackets give a $y$.

**Why it matters.** The numbers count outcomes of repeated yes/no trials: heads or tails, a voter who says yes or no, a component that works or fails. They are the heart of the binomial distribution in the field guide of [[dist-zoo|distributions]].

**What it is not.** It is not only a school curiosity about brackets, and it is not the same as the multiplication table. Also, the theorem as stated needs a whole-number power. For other powers there is a longer version with infinite sums.

**How to think about it.** Hold two pictures together: *choosing* (a group of $k$ out of $n$) and *expanding* (the coefficient of $x^{n-k}y^k$). The counting picture explains why the algebra works, and the algebra gives you identities for free. Setting $x = y = 1$ gives $\sum_k \binom{n}{k} = 2^n$: the total number of subsets of an $n$-element set.

?? What does setting $x = y = 1$ in the binomial theorem tell you?
- That the triangle contains only 1s.
- *That each row of the triangle adds up to $2^n$.
- That $n$ must be even.
- That Pascal's rule is false.
>> The left side is $2^n$ and the right side is the sum of the row, so the row sums to $2^n$.

## 3
**Expanding by hand.** Find $(x+y)^4$. Row 4 of the triangle is 1, 4, 6, 4, 1, so

$$(x+y)^4 = x^4 + 4x^3y + 6x^2y^2 + 4xy^3 + y^4.$$

Check with numbers: take $x = y = 1$: left side $2^4 = 16$, right side $1+4+6+4+1 = 16$. Take $x = 2$, $y = 1$: left $3^4 = 81$; right $16 + 4\cdot 8 + 6\cdot 4 + 4\cdot 2 + 1 = 16+32+24+8+1 = 81$. Good.

**Finding one coefficient.** What is the coefficient of $x^3$ in $(1 + x)^{10}$? It is $\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 120$.

**A fair coin.** Flip a fair coin 10 times. What is the chance of exactly 4 heads? Each particular sequence of 10 flips has chance $(1/2)^{10} = 1/1024$. The number of sequences with exactly 4 heads is $\binom{10}{4} = 210$. So the chance is $210/1024 \approx 0.205$, a little over one in five. For a biased coin with chance $p$ of heads the same count gives

$$P(\text{exactly } k \text{ heads}) = \binom{n}{k} p^k (1-p)^{n-k}.$$

**Building a row.** To get row 6 from row 5 (1, 5, 10, 10, 5, 1), add neighbours: 1, 1+5 = 6, 5+10 = 15, 10+10 = 20, 10+5 = 15, 5+1 = 6, 1. So row 6 is 1, 6, 15, 20, 15, 6, 1, which sums to 64, which is $2^6$.

**A tidy identity.** The "hockey stick": $\binom{2}{2} + \binom{3}{2} + \binom{4}{2} + \binom{5}{2} = 1 + 3 + 6 + 10 = 20 = \binom{6}{3}$. Following the diagonal 1, 3, 6, 10 down and then stepping across gives the next entry, 20.

?? What is the coefficient of $x^2 y^3$ in $(x+y)^5$?
- 5
- *10
- 15
- 20
>> The coefficient is $\binom{5}{2} = \binom{5}{3} = 10$.

## 4
**Under the hood (specialist).**

**Generalised theorem.** Newton extended the theorem to non-whole exponents. For any real $\alpha$ and real $x$ with $|x| < 1$,

$$(1+x)^\alpha = \sum_{k=0}^{\infty} \binom{\alpha}{k} x^k, \qquad \binom{\alpha}{k} = \frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!}.$$

For whole $\alpha \ge 0$ the series stops, recovering the usual theorem. For $\alpha = 1/2$ it gives $\sqrt{1+x} = 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \dots$, valid for $|x| < 1$ (and it also holds at $x = \pm 1$ in this case).

**Size and approximation.** The central coefficient satisfies $\binom{2m}{m} \sim \frac{4^m}{\sqrt{\pi m}}$ as $m \to \infty$, from Stirling's approximation. The binomial distribution with large $n$ is approximated by a normal curve with mean $np$ and variance $np(1-p)$ (de Moivre–Laplace theorem).

**Divisibility.** Lucas's theorem: for a prime $p$, $\binom{n}{k} \equiv \prod_i \binom{n_i}{k_i} \pmod p$, where $n_i$ and $k_i$ are the base-$p$ digits. Consequence: row $n$ of Pascal's triangle taken mod 2 gives the Sierpinski triangle pattern, and $\binom{n}{k}$ is odd exactly when every binary digit of $k$ is no larger than the matching digit of $n$.

**Computing.** Compute with integer arithmetic: loop $c \leftarrow c \cdot (n-i)/(i+1)$, which stays an integer at every step because $c = \binom{n}{i}$ before the division. `math.comb(n, k)` in Python does this exactly. For large $n$, use logarithms (`lgamma`) when only the size is needed.

**Intervals for a proportion.** If $X \sim \text{Binomial}(n, p)$ and you see $x$ successes, what can you say about $p$? The Clopper–Pearson interval (1934) inverts the exact binomial tail probabilities and guarantees at least the stated coverage, but is conservative. The Wilson interval (1927) and the Agresti–Coull interval (1998) have coverage closer to the nominal level, especially for small $n$. The simple "estimate plus or minus 1.96 standard errors" interval can behave poorly when $n$ is small or $p$ is near 0 or 1. See [[confidence-intervals]].

**Where AI meets it.** The binomial counts give the exact error bars for a model's accuracy on a test set: if a model gets 87 of 100 test items right, the number correct is a binomial count, and the intervals above say how uncertain the true accuracy is, which matters when comparing two models on small benchmarks ([[metrics]]). The same count gives the chance of a majority vote of independent classifiers being right ([[ensembles]]), where the independence assumption is the weak point: real models share errors, so the idealised calculation is too optimistic.

?? Why is the plain "estimate plus or minus 1.96 standard errors" interval unreliable for a proportion with few trials?
- It always gives intervals that are too wide.
- *The normal approximation behind it is poor when $n$ is small or $p$ is near 0 or 1, so actual coverage can fall well below 95%.
- Because the binomial distribution has no variance.
- Because standard errors cannot be computed for coin flips.
>> The normal curve fits a binomial badly in those cases, so better intervals (Wilson, Clopper–Pearson) are preferred.

## 5
**The frontier (researcher).**

**History and contested priority.** Pascal's 1654 treatise (printed 1665) is the best-known European account, but the triangle appeared earlier: Halayudha's commentary (10th century) on Pingala's work on poetic metres, al-Karaji and later al-Samawal in the Islamic world, and Jia Xian and Yang Hui in China. "Pascal's triangle" is a naming convention, not a claim of first discovery.

**Open and active questions.** Inference for a binomial proportion with small samples still has no single agreed answer. Brown, Cai and DasGupta (2001) showed in a widely cited study that the textbook interval's actual coverage is erratic, and recommended alternatives such as Wilson's. Which interval to prefer, and how to handle discrete data honestly, remains a live discussion. In combinatorics, identities for sums of binomial coefficients are now proved and discovered by computer: the Wilf–Zeilberger method (1990) proves many hypergeometric identities by algorithm, described in *A = B* by Petkovšek, Wilf and Zeilberger (1996).

**Asymptotics and limits.** Analytic combinatorics (Flajolet and Sedgewick, 2009) turns binomial-type counts into generating functions and reads asymptotic growth from them. Large-deviation theory sharpens the binomial tails: the chance that a fair coin gives a fraction of heads far from one half drops exponentially, at a rate given by relative entropy.

**Landmark works.**

- Pascal, treatise on the arithmetical triangle (written 1654, printed 1665).
- Newton's extension to general exponents (1660s, communicated in letters of 1676).
- Brown, Cai and DasGupta (2001), "Interval estimation for a binomial proportion", *Statistical Science*.

**Meeting with AI.** Evaluation of language models often rests on small test sets, so honest binomial intervals matter. A model that is 85% right on 40 items has a very wide plausible range of true accuracy. Open: how to report uncertainty for benchmarks that are re-used, partly leaked into training data, or graded by another model ([[llm-judge]]), where the independent-trials assumption breaks.

**Still unknown.** The best general interval for discrete data, and how to account for dependence between test items.

?? Why was Brown, Cai and DasGupta's 2001 paper influential?
- It proved Pascal's triangle was invented in India.
- *It showed the standard textbook interval for a proportion has erratic coverage and recommended better alternatives.
- It gave a formula for $\binom{n}{k}$ with no factorials.
- It proved the binomial theorem for fractional powers.
>> Their study of coverage made the case for replacing the simple interval with Wilson-type intervals.

@@ recurrence-relations
say: A recurrence defines each term of a sequence from the ones before it, as in Fibonacci numbers, and can often be solved to give a direct formula.
mixup: A recurrence is not yet a formula. It tells you how to get the next term from earlier ones, so to find the hundredth term you must find all the earlier ones, unless you solve the recurrence to get a closed form.
real: In his book *Liber Abaci* (1202), Leonardo of Pisa, known as Fibonacci, posed a puzzle about rabbits breeding month by month. The number of pairs follows 1, 1, 2, 3, 5, 8, 13 and so on, each term the sum of the two before it. The sequence was already known in Indian mathematics in connection with poetic metres, but Fibonacci's book brought it to Europe.

## 1
A staircase has $n$ steps. You can climb one step or two steps at a time. How many different ways are there to reach the top?

Think from the top backwards. The very last move was either a single step (from step $n-1$) or a double step (from step $n-2$). So the ways to reach step $n$ are the ways to reach step $n-1$ plus the ways to reach step $n-2$. For 1 step there is 1 way, for 2 steps there are 2 ways (1+1 or 2). For 3 steps: 2 + 1 = 3 ways. For 4: 3 + 2 = 5. Then 8, 13, 21, ...

You did not need a formula. You needed a rule that builds each answer from the ones before it. That is a **recurrence relation**. It is a recipe for the next number, plus a starting point.

The surprise is that, for many recipes, you can also find a shortcut that jumps straight to the hundredth number without walking up all the steps. Finding that shortcut is called solving the recurrence.

?? A staircase has 5 steps and you climb 1 or 2 at a time. Using the rule above, how many ways are there?
- 5
- 6
- *8
- 10
>> The counts run 1, 2, 3, 5, 8, so for 5 steps there are 8 ways.

## 2
**Definition.** A recurrence relation defines a sequence $a_0, a_1, a_2, \dots$ by giving some **initial terms** and a **rule** that expresses $a_n$ in terms of earlier terms. The Fibonacci numbers are

$$F_0 = 0,\quad F_1 = 1,\quad F_n = F_{n-1} + F_{n-2}\ \ (n \ge 2).$$

**Order and type.** The order is how far back the rule looks (Fibonacci has order 2). A recurrence is **linear** if each earlier term appears only multiplied by a number and added, and **constant-coefficient** if those numbers do not depend on $n$.

**Where you meet them.** Savings with interest: $B_n = 1.05\,B_{n-1}$. Loan repayment: the balance after each payment follows a recurrence. Loops in programs that update a value from its previous value. Population models. Tower of Hanoi: moving $n$ discs takes $T_n = 2T_{n-1} + 1$ moves. A recurrent neural network updates its state from its previous state, which is a recurrence too ([[sequence-nets]]).

**What it is not.** It is not a closed form, which is a formula giving $a_n$ directly from $n$. And a recurrence needs its starting values; the rule alone describes many sequences.

**How to think about it.** Think of a recurrence as a machine you feed with the last few terms. Solving it means finding the machine's overall behaviour. Because the same rule is applied again and again, the natural way to check a claimed formula is [[math-induction|proof by induction]]: check the start, then show the formula respects the rule.

?? Which is a recurrence relation for the number of moves $T_n$ to solve the Tower of Hanoi with $n$ discs?
- $T_n = n + 2$
- *$T_n = 2T_{n-1} + 1$, with $T_1 = 1$
- $T_n = T_{n-1} - 1$
- $T_n = n^2$
>> Move $n-1$ discs aside, move the largest, then move $n-1$ discs back: $2T_{n-1} + 1$ moves.

## 3
**Solving a linear recurrence by hand.** Take $a_n = 3a_{n-1} - 2a_{n-2}$ with $a_0 = 1$ and $a_1 = 3$.

First list terms: $a_2 = 3(3) - 2(1) = 7$, $a_3 = 3(7) - 2(3) = 15$, $a_4 = 3(15) - 2(7) = 31$.

Now guess that solutions have the form $a_n = r^n$. Put it into the rule: $r^n = 3r^{n-1} - 2r^{n-2}$. Divide by $r^{n-2}$: 

$$r^2 = 3r - 2 \quad\Longrightarrow\quad r^2 - 3r + 2 = 0 \quad\Longrightarrow\quad (r-1)(r-2) = 0.$$

This is the **characteristic equation**. The roots are $r = 1$ and $r = 2$, so the general solution is $a_n = A\cdot 1^n + B \cdot 2^n = A + B\,2^n$.

Fit the starting values. $a_0 = A + B = 1$. $a_1 = A + 2B = 3$. Subtract: $B = 2$, then $A = -1$. So

$$a_n = 2^{n+1} - 1.$$

Check: $n=2$ gives $8 - 1 = 7$ ✓. $n=3$ gives $16 - 1 = 15$ ✓. $n=4$ gives $32 - 1 = 31$ ✓.

**Fibonacci.** The characteristic equation of $F_n = F_{n-1} + F_{n-2}$ is $r^2 = r + 1$, with roots $\varphi = \frac{1+\sqrt5}{2} \approx 1.618$ and $\psi = \frac{1-\sqrt5}{2} \approx -0.618$. Fitting $F_0 = 0$, $F_1 = 1$ gives Binet's formula

$$F_n = \frac{\varphi^n - \psi^n}{\sqrt5}.$$

Test with $n = 5$: $\varphi^5 \approx 11.0902$, $\psi^5 \approx -0.0902$, difference $\approx 11.1803$, divided by $\sqrt5 \approx 2.2361$ gives 5.0000. ✓ Since $|\psi| < 1$, $F_n$ is the nearest whole number to $\varphi^n/\sqrt5$.

**Tower of Hanoi.** $T_n = 2T_{n-1} + 1$, $T_1 = 1$: terms 1, 3, 7, 15, 31, which suggests $T_n = 2^n - 1$. Induction: if $T_{n-1} = 2^{n-1} - 1$ then $T_n = 2(2^{n-1} - 1) + 1 = 2^n - 1$ ✓.

**Warning.** If the characteristic equation has a repeated root $r$, the solutions are $r^n$ and $n\,r^n$, not just $r^n$ twice.

?? For $a_n = 5a_{n-1} - 6a_{n-2}$, what is the characteristic equation and what are its roots?
- $r^2 = 5r + 6$, roots $6$ and $-1$.
- *$r^2 - 5r + 6 = 0$, roots $2$ and $3$.
- $r^2 + 5r + 6 = 0$, roots $-2$ and $-3$.
- $r = 5 - 6$, root $-1$.
>> Substituting $r^n$ gives $r^2 = 5r - 6$, which factorises as $(r-2)(r-3) = 0$.

## 4
**Under the hood (specialist).**

**Linear constant-coefficient theory.** For $a_n = c_1 a_{n-1} + \dots + c_d a_{n-d}$ with $c_d \neq 0$, the characteristic polynomial is $r^d - c_1 r^{d-1} - \dots - c_d$. If it has distinct roots $r_1, \dots, r_d$ (possibly complex), every solution is $\sum_i A_i r_i^n$, with the $A_i$ fixed by the $d$ initial values. A root $r$ of multiplicity $m$ contributes $r^n, n r^n, \dots, n^{m-1} r^n$. Real sequences with complex-conjugate roots $\rho e^{\pm i\theta}$ oscillate like $\rho^n \cos(n\theta + \phi)$, which uses [[eulers-formula]].

**Matrix view.** Write the state $v_n = (a_n, a_{n-1})^{\!\top}$. Then $v_n = M v_{n-1}$ with $M = \begin{pmatrix} 1 & 1 \\ 1 & 0\end{pmatrix}$ for Fibonacci, and $v_n = M^{n-1}v_1$. Roots of the characteristic polynomial are the eigenvalues of $M$. This gives a fast algorithm: compute $M^n$ by repeated squaring in $O(\log n)$ multiplications, so $F_n$ is cheap even for huge $n$ (with big integers or modular arithmetic).

**Stability.** The sequence grows like $|r_{\max}|^n$. If all roots have modulus below 1, terms shrink to 0; if the largest has modulus above 1, they blow up. This is the same condition that decides whether a numerical method is stable ([[numerical-error]]) and whether an iteration settles ([[fixed-point-iteration]]).

**Non-homogeneous and generating functions.** For $a_n = c\,a_{n-1} + f(n)$ add a particular solution to the homogeneous one. Generating functions turn the recurrence into an algebraic equation for $G(x) = \sum a_n x^n$. For Fibonacci, $G(x) = \frac{x}{1 - x - x^2}$, and partial fractions give Binet's formula.

**Divide and conquer.** Algorithm running times satisfy recurrences such as $T(n) = 2T(n/2) + n$ (merge sort). The Master theorem handles $T(n) = aT(n/b) + f(n)$ with $a \ge 1$, $b > 1$: for $f(n) = \Theta(n)$ and $a = b = 2$ we get $T(n) = \Theta(n \log n)$.

**Loan example.** A loan balance obeys $B_n = (1+i)B_{n-1} - P$. With $B_0 = 10{,}000$, monthly rate $i = 0.01$ and 12 payments, setting $B_{12} = 0$ gives $P = \frac{B_0\, i}{1 - (1+i)^{-12}} \approx 888.49$.

**Where AI meets it.** A recurrent network computes $h_t = f(Wh_{t-1} + Ux_t)$, a nonlinear recurrence in the hidden state ([[sequence-nets]]). The linear theory above explains why gradients through long chains vanish or explode: repeated multiplication by a matrix scales components like $r^n$ ([[vanishing]]). Modern state-space sequence layers are built on linear recurrences whose roots are chosen to stay near the stability boundary. The analogy to the linear theory is only exact for linear layers. With a nonlinearity such as tanh, the solution cannot be written as a sum of powers, and behaviour can be chaotic.

?? A linear recurrence has characteristic roots 0.5 and 1.2. What happens to a typical solution as $n$ grows?
- It tends to 0.
- *It grows without bound, like $1.2^n$.
- It settles at 0.5.
- It oscillates between 0.5 and 1.2.
>> The larger-modulus root 1.2 dominates, so a generic solution grows like $1.2^n$.

## 5
**The frontier (researcher).**

**Decidability.** A famous open problem: given a linear recurrence with integer coefficients and integer initial values, can an algorithm decide whether the value zero ever appears in the sequence? This is the **Skolem problem**. It is known to be decidable for recurrences of small order: Mignotte, Shorey and Tijdeman (1984) and Vereshchagin (1985) covered order 3 and real-valued order 4, Bacik (2024) completed order 4, and it is open for order 5 and above. A related problem, the **Positivity problem** (are all terms positive?), is also open in general. Ouaknine and Worrell showed that it is decidable up to order 5, and that deciding it at order 6 would need major advances on long-open questions in Diophantine approximation.

**Closed forms and algorithms.** Which recurrences with polynomial coefficients have closed-form or hypergeometric solutions can now be decided by algorithm (Petkovšek's algorithm, 1992, finds hypergeometric solutions). Zeilberger's creative telescoping (1990s) produces recurrences for sums automatically; the book *A = B* by Petkovšek, Wilf and Zeilberger (1996) gives the theory.

**Analytic combinatorics.** Flajolet and Sedgewick (2009) show how to read the growth rate of a counting sequence from the singularities of its generating function, turning a recurrence into asymptotic estimates.

**Landmark works.**

- Fibonacci, *Liber Abaci* (1202).
- Petkovšek, Wilf and Zeilberger, *A = B* (1996).
- Flajolet and Sedgewick, *Analytic Combinatorics* (2009).

**Meeting with AI.** Sequence models are recurrences at heart. Whether a learned recurrence can store information over very long spans without the instabilities above is a central design question for [[sequence-nets]]. Choosing the eigenvalues of a linear recurrence layer, and proving what such layers can and cannot represent, is under active study. Another link: language models are used to guess closed forms from sequence terms, and these guesses then need a proof, usually by induction ([[math-induction]]).

**Still unknown.** Whether the Skolem and Positivity problems are decidable in general, and what the right recurrence structure is for models that must remember across millions of steps.

?? What is the Skolem problem?
- Finding the closed form of the Fibonacci numbers.
- *Deciding whether a linear recurrence with integer data ever produces the value zero.
- Counting the ways to climb a staircase.
- Proving that all recurrences have closed forms.
>> It asks for an algorithm that decides if zero appears in an integer linear recurrence sequence, and it is open in general.

@@ series-sums
say: Adding the terms of an arithmetic series, which step by a fixed amount, or a geometric series, which multiply by a fixed ratio, has a short formula.
mixup: People mix up the two kinds. In an arithmetic series you add the same amount each time (2, 5, 8, ...); in a geometric series you multiply by the same ratio each time (3, 6, 12, ...). The sum formulas are different, and the geometric one fails if the ratio is exactly 1.
real: A well-known story says that a schoolboy named Carl Friedrich Gauss, asked to add the numbers from 1 to 100, quickly paired 1 with 100, 2 with 99 and so on, to get 50 pairs of 101, which is 5,050. Historians doubt the details of the tale, but the pairing trick is genuine and is how the formula is usually taught. Archimedes, in the third century BC, summed a geometric series to find the area of a parabolic segment.

## 1
Add the numbers from 1 to 10 the long way: 1 + 2 + 3 + ... + 10. It is slow. Here is a quicker way. Write the list forwards, and again backwards underneath:

```
 1   2   3   4   5   6   7   8   9  10
10   9   8   7   6   5   4   3   2   1
```

Every column adds to 11, and there are 10 columns. That counts the list twice, so one list adds to 10 times 11 divided by 2, which is 55.

Now do the same for 1 to 100. Each column adds to 101, there are 100 columns, and one list is half of that: 100 times 101 divided by 2, which is 5,050. You added a hundred numbers in one step.

That works when each number is the same step above the last. There is a second kind of list where each number is a fixed multiple of the last, like 1, 2, 4, 8, 16, as with a chessboard where each square has twice the grains of rice of the one before. That one also has a short formula. These two kinds are **arithmetic** and **geometric series**.

?? Which method adds 1 + 2 + ... + 20 in one step?
- Add 20 to itself 20 times.
- *Pair 1 with 20, 2 with 19, and so on, giving 10 pairs of 21, which is 210.
- Multiply 20 by 20.
- Guess.
>> Pairing ends from outside in gives equal sums, so the total is 10 times 21.

## 2
A **sequence** is a list of numbers, and it is a function of the term number ([[function]]). A **series** is the sum of the terms of a sequence.

**Arithmetic series.** Terms $a, a+d, a+2d, \dots$ with first term $a$ and common difference $d$. The sum of the first $n$ terms is

$$S_n = \frac{n}{2}\bigl(2a + (n-1)d\bigr) = \frac{n}{2}(\text{first} + \text{last}).$$

**Geometric series.** Terms $a, ar, ar^2, \dots$ with first term $a$ and common ratio $r$. If $r \neq 1$,

$$S_n = a\,\frac{1 - r^n}{1 - r}.$$

If $r = 1$ every term equals $a$ and $S_n = na$.

**Infinite geometric series.** If $|r| < 1$ the terms shrink and the total of infinitely many terms settles at

$$S_\infty = \frac{a}{1-r}.$$

This is the first example of an infinite sum with a finite answer ([[convergence-series]]).

**Why it matters.** Loan repayments, savings plans, annuities and depreciation are geometric sums. Triangular numbers (1, 3, 6, 10, ...) and many counting formulas are arithmetic sums. Algorithms that double their work at each stage have total cost given by a geometric sum.

**What it is not.** It is not the same as a recurrence ([[recurrence-relations]]), though both describe terms built from earlier ones. A series is the *total*, not the list.

**How to think about it.** Experts see both formulas as a trick of telescoping: multiply the geometric sum by $r$, subtract, and nearly everything cancels. The arithmetic sum is the "average term times the number of terms". Remember this: sum = number of terms times average term, for arithmetic; and for geometric, the answer is dominated by the biggest term when $|r| > 1$ and by the first terms when $|r| < 1$.

?? What is the sum of the first 5 terms of 3, 6, 12, 24, 48?
- 96
- *93, because $3 \cdot \frac{2^5 - 1}{2 - 1} = 93$.
- 90
- 45
>> Here $a = 3$, $r = 2$, $n = 5$, giving $3 \times 31 = 93$ (and indeed $3+6+12+24+48 = 93$).

## 3
**Arithmetic example.** Add 2 + 5 + 8 + ... for 20 terms. Here $a = 2$, $d = 3$, $n = 20$. The last term is $2 + 19 \times 3 = 59$. Sum $= \frac{20}{2}(2 + 59) = 10 \times 61 = 610$. Using the other form: $\frac{20}{2}(2 \cdot 2 + 19 \cdot 3) = 10 \times 61 = 610$. ✓

**Geometric example.** Add 3 + 6 + 12 + ... for 8 terms: $a = 3$, $r = 2$, $n = 8$. $S_8 = 3 \cdot \frac{2^8 - 1}{2 - 1} = 3 \times 255 = 765$.

**Why the formula works (the subtract trick).** Write $S = a + ar + ar^2 + \dots + ar^{n-1}$. Multiply by $r$: $rS = ar + ar^2 + \dots + ar^n$. Subtract: $S - rS = a - ar^n$, so $S(1-r) = a(1-r^n)$, and $S = a\frac{1-r^n}{1-r}$ when $r \ne 1$.

**Infinite example.** $1 + \frac12 + \frac14 + \frac18 + \dots$ has $a=1$, $r=\frac12$, so the total is $\frac{1}{1 - 1/2} = 2$. Partial sums: 1, 1.5, 1.75, 1.875, and so on. The first ten terms sum to $2 - 2^{-9} = 1.998046875$, already within 0.002 of 2.

**Repeating decimals.** $0.999\ldots = \frac{9}{10} + \frac{9}{100} + \dots$ has $a = 0.9$, $r = 0.1$, so it equals $\frac{0.9}{0.9} = 1$. Exactly 1, not just close to it.

**Loan.** You borrow £10,000 at 1% interest per month, repaid by 12 equal monthly payments $P$. The present value of the payments is a geometric sum: $P\left(\frac{1}{1.01} + \frac{1}{1.01^2} + \dots + \frac{1}{1.01^{12}}\right) = 10{,}000$. With $a = \frac{1}{1.01}$, $r = \frac{1}{1.01}$ the bracket equals $\frac{1 - 1.01^{-12}}{0.01} \approx 11.2551$, so $P \approx 10{,}000 / 11.2551 \approx 888.49$.

**Savings.** Pay £100 at the end of each month into an account earning 0.5% a month, for 24 months. The value at the end is $100 \cdot \frac{1.005^{24} - 1}{0.005} \approx 2{,}543.20$.

**Chessboard.** One grain on the first square, doubling each time: the 64 squares hold $2^{64} - 1 = 18{,}446{,}744{,}073{,}709{,}551{,}615$ grains.

?? What does $0.1 + 0.01 + 0.001 + \dots$ (going on forever) equal?
- 0.111 and stops somewhere
- *$\frac{1}{9}$, because $a = 0.1$, $r = 0.1$ gives $\frac{0.1}{0.9}$
- $\frac{1}{10}$
- It has no sum.
>> With $|r| = 0.1 < 1$, the sum is $\frac{a}{1-r} = \frac{0.1}{0.9} = \frac19$.

## 4
**Under the hood (specialist).**

**Proofs and conditions.** Both finite formulas are identities, proved by induction ([[math-induction]]) or directly. The infinite formula $\sum_{n=0}^{\infty} ar^n = \frac{a}{1-r}$ holds exactly when $|r| < 1$ (for $a \ne 0$). For $|r| \ge 1$ the partial sums do not settle, so the series diverges. The formula for the finite sum is also valid for complex $r \neq 1$, and the infinite one for complex $|r| < 1$.

**Sums of powers.** $\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$ and $\sum_{k=1}^n k^3 = \left(\frac{n(n+1)}{2}\right)^2$. In general, Faulhaber's formula writes $\sum k^p$ as a polynomial in $n$ of degree $p+1$ whose coefficients involve the Bernoulli numbers. Check $n=3$, $p = 2$: $1 + 4 + 9 = 14$ and $\frac{3 \cdot 4 \cdot 7}{6} = 14$ ✓.

**Cost analysis.** A loop that halves its problem size does work $n + \frac{n}{2} + \frac{n}{4} + \dots < 2n$, a geometric sum, so the total is $O(n)$. If instead work doubles at each level over $\log_2 n$ levels, the sum $1 + 2 + 4 + \dots + n$ is $2n - 1$, dominated by its last term. Distinguishing "first term dominates", "all terms equal" and "last term dominates" is the idea behind the Master theorem for recurrences.

**Discounting and perpetuities.** A stream of payments of $C$ each year forever, discounted at rate $i$, is worth $\frac{C}{i}$ (from $a = \frac{C}{1+i}$, $r = \frac{1}{1+i}$).

**Numerical summation.** In floating point, adding many numbers loses accuracy because small values are swallowed by large partial sums. Naive summation of $n$ terms can have error growing in proportion to $n$ times the machine precision; pairwise (tree) summation reduces the worst-case bound to grow like $\log n$; Kahan's compensated summation (1965) keeps a running correction and gives an error bound that does not grow with $n$ to first order. In NumPy, `np.sum` uses pairwise summation; `math.fsum` returns an exactly rounded sum.

```python
import math
xs = [0.1] * 10
print(sum(xs), math.fsum(xs))   # 0.9999999999999999  1.0
```

**Euler–Maclaurin.** Sums are compared with integrals: $\sum_{k=a}^{b} f(k) \approx \int_a^b f(x)\,dx + \frac{f(a)+f(b)}{2} + \dots$, with explicit error terms involving Bernoulli numbers. This is how $\sum 1/k$ is shown to grow like $\ln n$.

**Where AI meets it.** The discounted return in [[reinforcement]], $\sum_{t\ge 0}\gamma^t r_t$, is a geometric-style series: if rewards are bounded by $R$ and $0 \le \gamma < 1$, the return is at most $R/(1-\gamma)$, so it is finite. That bound is why discounting makes the problem well posed. Floating-point summation error also matters in training: gradient sums over large batches are accumulated in higher precision for exactly the reason above ([[floating-point]]). The link in the first case is the same formula; in the second it is the same error phenomenon, not the same mathematics.

?? A reward of at most 1 per step and discount $\gamma = 0.99$. What is the largest possible discounted return?
- 1
- 99
- *100
- It is infinite.
>> The bound is $\frac{R}{1-\gamma} = \frac{1}{0.01} = 100$.

## 5
**The frontier (researcher).**

**History.** Archimedes's method for the parabola summed $1 + \frac14 + \frac1{16} + \dots = \frac43$ by exhaustion, without limits as we now know them. The finite sums of powers were treated by Faulhaber (early 17th century) and Jacob Bernoulli, whose *Ars Conjectandi* (published 1713) introduced the numbers that carry his name. Cauchy's *Cours d'analyse* (1821) set convergence of infinite series on firm ground.

**Open and active problems.**

- **Summation with minimal error.** Higham (1993) analysed the accuracy of floating-point summation orderings, and later work studies how to sum in parallel on GPUs, where order is not fixed and results vary from run to run ([[floating-point]]). Reproducible summation is still a practical concern for scientific computing and for training reproducibility.
- **Closed forms and acceleration.** Series that converge slowly can be accelerated by methods such as Aitken's delta-squared (1926), Shanks's transformation (1955) and Richardson extrapolation, and the theory of when they work is incomplete for general series.
- **Exact evaluation.** Algorithms by Gosper (1978) decide when a sum of hypergeometric terms has an indefinite closed form, and Zeilberger's methods handle definite sums.

**Landmark works.**

- Bernoulli, *Ars Conjectandi* (1713), for sums of powers.
- Kahan (1965), "Pracniques: further remarks on reducing truncation errors", introducing compensated summation.
- Higham (1993), "The accuracy of floating point summation", *SIAM Journal on Scientific Computing*.

**Meeting with AI.** Training large models sums gradients across thousands of devices, in an order that can change between runs, so results can differ slightly. Whether low-precision formats (16-bit or 8-bit numbers) can be used in sums without harming results, and which parts need higher precision, is an active engineering question. In reinforcement learning, the choice of $\gamma$ trades short-term and long-term reward, and how to handle $\gamma$ close to 1 stably is studied.

**Still unknown.** The best general trade-off between speed, reproducibility and accuracy in parallel summation, and how to choose precision automatically.

?? What does Kahan's compensated summation aim to do?
- Make sums run faster.
- *Keep a running correction for the rounding lost in each addition, so the error does not grow with the number of terms.
- Prove that series converge.
- Replace floating-point by whole numbers.
>> It tracks the small bits lost to rounding and feeds them back in.

@@ limit-sequence
say: A sequence has a limit if its terms get and stay as close as you like to a single number as you go further along.
mixup: A limit is not a number the sequence must reach, and "gets closer" is not enough. The terms 1, 0, 1, 0... get closer to nothing in particular, and a sequence can reach its limit (a constant one) or never touch it. What matters is that the terms eventually stay within any distance you choose.
real: Augustin-Louis Cauchy's textbook *Cours d'analyse* (1821) gave a version of the limit that made calculus rigorous. A little earlier, Bernard Bolzano (1817) had stated the same kind of condition, but his work was little read at the time. The exact "for every distance, from some point on" form we use today was shaped later in the 19th century, notably by Karl Weierstrass.

## 1
Cut a cake in half and eat one half. Then eat half of what is left, then half of that, and so on. Your total eaten is 1/2, then 3/4, then 7/8, then 15/16. You never quite finish the cake, but you get as near as you like. After ten bites, the part left is under a thousandth of the cake.

Pick any tiny leftover you can name, say one millionth. If you keep going long enough (twenty bites), the leftover is smaller than that, and it stays smaller for every later bite. That "eventually always inside" is the heart of a **limit**. The numbers 1/2, 3/4, 7/8, ... have the limit 1.

Contrast this with a flickering light: on, off, on, off. The light does not get close to any single state, so there is no limit.

A limit is a promise about the far end of a list. However small a gap you demand, there is a point after which every term is within that gap.

?? Which list does NOT settle on a single number?
- 1, 1/2, 1/3, 1/4, ...
- 0.9, 0.99, 0.999, ...
- *1, -1, 1, -1, ...
- 5, 5, 5, 5, ...
>> The list that alternates between 1 and -1 never stays close to one number, so it has no limit.

## 2
A **sequence** is a list $a_1, a_2, a_3, \dots$, a function of the term number ([[function]]). We say $a_n \to L$ ("tends to $L$"), and write $\lim_{n\to\infty} a_n = L$, if:

> For every distance $\varepsilon > 0$ there is a point $N$ such that for every $n \ge N$, $|a_n - L| < \varepsilon$.

Read it as a game. A challenger names a gap $\varepsilon$, however small. You must answer with a position $N$ after which every term is within $\varepsilon$ of $L$. If you can always win, $L$ is the limit.

**Convergent and divergent.** A sequence with a limit **converges**; otherwise it **diverges**. Divergence includes growing without bound (1, 2, 3, ...), oscillating (1, -1, 1, ...), and wandering.

**Why it matters.** Anything that settles down is a statement about a limit: an iterative calculation on a calculator, a decimal expansion, a training loss levelling off. Derivatives and integrals are both limits ([[ftc]]), and an infinite sum is defined as the limit of its running totals ([[convergence-series]]).

**What it is not.** It is not "gets closer": the sequence $2, 1.5, 1.2, 1.1, 1.05, \dots$ gets closer to 0 at every step, but its limit is 1. It also does not require the sequence to avoid the limit, or to approach from one side.

**How to think about it.** A limit says where a sequence is heading in the long run, and the definition makes "long run" exact. Experts think of it as a tolerance and a threshold. The same pattern, with "inputs near a point" in place of "terms far along", gives the definition for functions ([[epsilon-delta]]). Whether a sequence that "squeezes together" has anywhere to land depends on the real numbers having no gaps ([[completeness-reals]]).

?? A sequence is $a_n = 1 + \frac{1}{n}$. It gets closer and closer to 0 as $n$ grows. True or false?
- True, because it decreases.
- *False: it decreases but its limit is 1, since the term $\frac1n$ shrinks to 0.
- True, because $\frac1n$ is in it.
- False, because it has no limit.
>> Decreasing is not the same as tending to 0; here $a_n \to 1$.

## 3
**Proving a limit by hand.** Show that $a_n = \dfrac{3n+1}{n+2} \to 3$.

Compute the distance from 3:

$$|a_n - 3| = \left|\frac{3n + 1 - 3(n+2)}{n+2}\right| = \frac{5}{n+2}.$$

Now suppose the challenger picks $\varepsilon = 0.01$. We need $\frac{5}{n+2} < 0.01$, which means $n + 2 > 500$, so $n > 498$. Take $N = 499$. Check: $n = 499$ gives $\frac{5}{501} \approx 0.00998 < 0.01$ ✓. And $n = 498$ gives exactly $\frac{5}{500} = 0.01$, which is not less than 0.01, so 499 is the first that works.

For a general $\varepsilon$: need $n + 2 > \frac{5}{\varepsilon}$, so choose $N$ to be any whole number larger than $\frac{5}{\varepsilon}$. This works for every $\varepsilon$, so the limit is 3.

**A table of terms.**

| $n$ | $a_n$ | $\|a_n - 3\|$ |
|---|---|---|
| 1 | 4/3 = 1.333 | 1.667 |
| 10 | 31/12 = 2.583 | 0.417 |
| 100 | 301/102 = 2.951 | 0.049 |
| 1000 | 3001/1002 = 2.995 | 0.005 |

**A sequence that settles by iteration.** Start $x_0 = 1.5$ and use $x_{k+1} = \frac{x_k + 2/x_k}{2}$. Terms: 1.5, 1.416667, 1.414216, 1.414214. These approach $\sqrt{2} = 1.41421356\ldots$, and the error roughly squares at each step ([[fixed-point-iteration]]).

**A sequence with no limit.** $a_n = (-1)^n$. Suppose the limit were $L$, and take $\varepsilon = \frac12$. Terms are $1$ and $-1$ infinitely often, but no number is within $\frac12$ of both 1 and $-1$ (they are 2 apart). So no $N$ works.

**Rules that help.** If $a_n \to A$ and $b_n \to B$ then $a_n + b_n \to A + B$, $a_n b_n \to AB$, and $a_n / b_n \to A/B$ provided $B \ne 0$. For example, $\frac{3n+1}{n+2} = \frac{3 + 1/n}{1 + 2/n} \to \frac{3 + 0}{1 + 0} = 3$.

?? For $a_n = \frac{2n}{n+1}$, what is the limit, and what $N$ guarantees $|a_n - 2| < 0.1$?
- Limit 1; $N = 10$.
- Limit 2; $N = 10$.
- *Limit 2; $N = 20$, since $|a_n - 2| = \frac{2}{n+1} < 0.1$ needs $n + 1 > 20$.
- No limit.
>> The distance is $\frac{2}{n+1}$; for $n \ge 20$, $\frac{2}{n+1} \le \frac{2}{21} < 0.1$ (and $n = 19$ gives exactly 0.1, which fails).

## 4
**Under the hood (specialist).**

**Basic facts.** A limit, if it exists, is unique. A convergent sequence is bounded. Limits respect sums, products and (for non-zero denominators) quotients. If $a_n \le b_n \le c_n$ and $a_n, c_n \to L$, then $b_n \to L$ (squeeze theorem).

**Monotone convergence.** A sequence that is non-decreasing and bounded above converges, to its least upper bound. This needs the completeness of the real numbers ([[completeness-reals]]): in the rationals the statement is false, because the sequence 1, 1.4, 1.41, 1.414, ... of decimal truncations of $\sqrt2$ is increasing and bounded but has no rational limit.

**Cauchy sequences.** A sequence is Cauchy if for every $\varepsilon > 0$ there is $N$ with $|a_m - a_n| < \varepsilon$ for all $m, n \ge N$. In the real numbers, a sequence converges if and only if it is Cauchy. This is useful because it needs no knowledge of the limit. A space where every Cauchy sequence converges is called **complete**.

**Subsequences.** Bolzano–Weierstrass: every bounded sequence of real numbers has a convergent subsequence. A sequence converges to $L$ if and only if it is bounded and every convergent subsequence has limit $L$.

**Rates of convergence.** If $|a_{n+1} - L| \le c\,|a_n - L|$ with $0 < c < 1$ the convergence is **linear**; if $|a_{n+1} - L| \le C|a_n - L|^2$ it is **quadratic**, doubling the correct digits each step (Newton's method near a simple root). Slow sequences can be accelerated: Aitken's delta-squared process (1926) uses $a_n - \frac{(a_{n+1}-a_n)^2}{a_{n+2} - 2a_{n+1} + a_n}$.

**Limit superior and inferior.** For any bounded sequence, $\limsup a_n$ and $\liminf a_n$ always exist, and the sequence converges if and only if they are equal.

```python
x = 1.5
for k in range(5):
    x = (x + 2 / x) / 2
    print(k, x, abs(x - 2**0.5))
```

**Where AI meets it.** Training is meant to produce a sequence of parameter vectors whose loss settles. Robbins and Monro (1951) showed that stochastic approximation converges (under conditions on the noise and the function) if the step sizes $\alpha_t$ satisfy $\sum \alpha_t = \infty$ and $\sum \alpha_t^2 < \infty$, which is the background to [[learning-rate]] schedules and [[sgd]]. In practice, networks are non-convex and nobody uses exactly these schedules, so the theorem explains the shape of the idea rather than guaranteeing a particular run. Convergence of the loss is also checked empirically, using the same tolerance idea: stop when the change is below $\varepsilon$ for some number of steps ([[gradient-descent]]).

?? Why is "increasing and bounded, hence convergent" false for sequences of rational numbers?
- Because rational numbers cannot be added.
- *Because the limit may be irrational, so it is not in the rationals, which have gaps.
- Because rational sequences cannot be bounded.
- It is true for rational numbers too.
>> Truncations of $\sqrt2$ are rational, increasing and bounded, but their limit $\sqrt2$ is not rational.

## 5
**The frontier (researcher).**

**History and rigour.** The modern definition emerged over the 19th century: Bolzano (1817) and Cauchy (1821) gave the first rigorous accounts, and Weierstrass's lectures from the 1860s gave the "for every epsilon there exists" form. The construction of the real numbers by Dedekind and by Cantor (both 1872) supplied the missing completeness.

**Open and active problems.**

- **Convergence of algorithms.** For iterative methods on complicated systems, proving that they converge, and how fast, is often hard. This includes non-convex optimisation, multi-agent learning and nonlinear dynamical systems, where sequences can cycle or behave chaotically.
- **Rates and stopping rules.** Knowing that a sequence converges is different from knowing when to stop. Computable error bounds, and certified computation that returns an interval guaranteed to contain the limit, belong to numerical analysis and interval arithmetic ([[numerical-error]]).
- **Foundations.** In constructive mathematics a limit is only meaningful if you can also say how fast the sequence converges, because otherwise no algorithm can find $N$ for a given $\varepsilon$. Errett Bishop's *Foundations of Constructive Analysis* (1967) builds analysis this way, with a modulus of convergence included in the data.

**Landmark works.**

- Cauchy, *Cours d'analyse* (1821).
- Robbins and Monro (1951), "A stochastic approximation method".
- Bishop (1967), *Foundations of Constructive Analysis*.

**Meeting with AI.** Training dynamics at large scale show effects that classical convergence theory does not describe: loss curves that fall in steps, sudden spikes ([[loss-spikes]]), and models that keep improving long after the training loss looks flat. Another live question is whether the sequence of iterates of a large model actually converges to a point, or just to a region, and what the limit looks like. Last-iterate convergence for games, as in training of adversarial networks, is known to fail for simple methods that converge only on average.

**Still unknown.** Convergence guarantees that match what works in practice for deep networks, and general tools that tell you from a finite run whether the limit has really been reached.

?? What does a modulus of convergence supply in constructive analysis?
- A proof that all sequences converge.
- *For each $\varepsilon$, an explicit $N$ after which all terms are within $\varepsilon$ of the limit.
- A way to avoid real numbers.
- The sum of the series.
>> It makes the limit usable as data by giving a rule that produces $N$ from $\varepsilon$.

@@ epsilon-delta
say: The epsilon-delta definition says a function's value can be forced as close as you like to a target by choosing inputs close enough to a point.
mixup: Epsilon and delta are not tiny fixed numbers. Epsilon is any tolerance a challenger chooses on the output, and delta is your reply on the input, and it usually depends on epsilon. The definition also ignores what happens exactly at the point itself, only near it.
real: Cauchy gave a verbal version of the limit in 1821, and the explicit use of epsilon and delta as inequalities became standard through the lectures of Karl Weierstrass in Berlin from the 1860s. In the 1960s, Abraham Robinson (1966, *Non-standard Analysis*) showed that infinitely small quantities can be made logically sound, giving a second, equally rigorous route to calculus.

## 1
You are making a part for a machine. The customer says: "The length must be within 0.01 millimetres of 7." Your machine setting controls the length through a dial, and the dial has some error of its own. You need to know: how precisely must I set the dial to guarantee the customer's tolerance?

If turning the dial by 1 unit changes the length by 3 millimetres, then to keep the length within 0.01 you need the dial within 0.01 divided by 3, about 0.0033. Whatever tolerance the customer names, you can answer with a dial tolerance.

That conversation is the **epsilon-delta** definition. The customer's tolerance on the output is $\varepsilon$ (epsilon). Your reply, the tolerance on the input, is $\delta$ (delta). A function has a limit if, for every demand the customer makes, you can find a reply that works.

The point of the game is to say "gets close" without waving your hands. It turns a vague feeling into a challenge that either can or cannot be met.

?? In the machine example, the customer tightens the tolerance from 0.01 to 0.001. What happens to the dial tolerance you need?
- It stays the same.
- *It must get smaller too.
- It can get larger.
- It no longer matters.
>> A stricter demand on the output means a stricter setting on the input; delta depends on epsilon.

## 2
**Definition.** Let $f$ be a function defined near a point $a$ (it need not be defined at $a$ itself). We say $\displaystyle\lim_{x \to a} f(x) = L$ if:

> For every $\varepsilon > 0$ there is a $\delta > 0$ such that whenever $0 < |x - a| < \delta$, we have $|f(x) - L| < \varepsilon$.

The "$0 <$" means $x \ne a$: the value at the point itself is irrelevant to the limit.

**The game.** An adversary picks $\varepsilon$. You must find $\delta$. If you can always do so, the limit is $L$. If the adversary has some $\varepsilon$ for which every $\delta$ fails, the limit is not $L$.

**Why it matters.** Calculus used "infinitely small" quantities for 150 years before this. The epsilon-delta form put it on firm logical ground. It is the standard that the whole of analysis, the careful theory behind calculus, is built to ([[continuity]], [[ftc]], [[convergence-series]]).

**What it is not.** It is not a recipe for computing limits; you normally use rules. It is a definition and a tool for proofs. It also does not need $f(a)$ to equal $L$: when it does, the function is *continuous* at $a$.

**How to think about it.** Read it from the outside in: the output tolerance is given, and you search for an input tolerance. This is the same pattern as the definition for sequences ([[limit-sequence]]), where "$n$ far enough along" played the role of "$x$ close enough". A statement with "for every ... there exists ..." in this order is a contract in which the second quantity may depend on the first.

?? In the definition, why is $x = a$ excluded by writing $0 < |x - a|$?
- Because $f(a)$ never exists.
- *Because the limit describes behaviour near $a$, and the value at $a$ itself may be different or missing.
- Because delta must be zero there.
- Because $x$ can never equal $a$ in any function.
>> The limit of $\frac{x^2-1}{x-1}$ at 1 exists even though the function is undefined at 1.

## 3
**Example 1: a straight line.** Show $\lim_{x \to 2} (3x + 1) = 7$.

We need $|f(x) - 7| < \varepsilon$. Compute: $|3x + 1 - 7| = |3x - 6| = 3|x - 2|$. So $3|x-2| < \varepsilon$ exactly when $|x - 2| < \varepsilon/3$. Choose $\delta = \varepsilon/3$. Check with $\varepsilon = 0.06$: $\delta = 0.02$. If $x = 2.019$ then $f(x) = 6.057 + 1 = 7.057$, and $|7.057 - 7| = 0.057 < 0.06$ ✓.

**Example 2: a curve.** Show $\lim_{x\to 3} x^2 = 9$.

$|x^2 - 9| = |x - 3|\,|x + 3|$. The factor $|x+3|$ is not constant, so we first limit how far $x$ can stray. Require $\delta \le 1$. Then $|x - 3| < 1$ means $2 < x < 4$, so $|x + 3| < 7$. Then

$$|x^2 - 9| < 7|x - 3|.$$

To make this less than $\varepsilon$ it is enough that $|x - 3| < \varepsilon/7$. So choose $\delta = \min(1, \varepsilon/7)$. Check with $\varepsilon = 0.07$: $\delta = \min(1, 0.01) = 0.01$. At $x = 3.009$: $x^2 = 9.054081$, and $|9.054081 - 9| = 0.054081 < 0.07$ ✓.

**Example 3: a limit that fails.** Does $\lim_{x\to 0}\sin(1/x)$ exist? As $x \to 0$ the function swings between $-1$ and $1$ infinitely often. Take $\varepsilon = \frac12$. Any $\delta > 0$ contains points where $\sin(1/x) = 1$ and points where it equals $-1$ (for example $x = \frac{1}{\pi/2 + 2\pi k}$ and $x = \frac{1}{3\pi/2 + 2\pi k}$ for large $k$). No single $L$ is within $\frac12$ of both. So there is no limit.

**Example 4: removable hole.** $f(x) = \frac{x^2-1}{x-1}$ is undefined at 1, but for $x \ne 1$ it equals $x + 1$. Then $|f(x) - 2| = |x - 1|$, so $\delta = \varepsilon$ works, and the limit is 2.

**The pattern.** (1) Write $|f(x) - L|$. (2) Factor out $|x - a|$. (3) Bound what is left, using a first cap on $\delta$. (4) Set $\delta$ as the smaller of the caps.

?? For $\lim_{x\to 2} 5x = 10$, which $\delta$ works for a given $\varepsilon$?
- $\delta = 5\varepsilon$
- *$\delta = \varepsilon/5$
- $\delta = \varepsilon + 5$
- $\delta = 10$
>> $|5x - 10| = 5|x - 2| < \varepsilon$ when $|x-2| < \varepsilon/5$.

## 4
**Under the hood (specialist).**

**Quantifier structure.** The statement is $\forall \varepsilon>0\ \exists \delta>0\ \forall x\ (0<|x-a|<\delta \Rightarrow |f(x)-L|<\varepsilon)$. Its negation, used to show a limit is not $L$, is: there is some $\varepsilon > 0$ such that for every $\delta > 0$ some $x$ with $0 < |x - a| < \delta$ has $|f(x) - L| \ge \varepsilon$. Order matters: swapping "for all $\varepsilon$ there is $\delta$" with "there is $\delta$ for all $\varepsilon$" changes the meaning entirely.

**Sequential characterisation.** $\lim_{x\to a} f(x) = L$ if and only if for every sequence $x_n \to a$ with $x_n \neq a$, $f(x_n) \to L$. This links functions and sequences ([[limit-sequence]]) and is the quickest way to show a limit fails, by finding two sequences with different image limits.

**Uniformity.** In the definition, $\delta$ may depend on both $\varepsilon$ and the point $a$. If one $\delta$ works for the whole domain, the function is **uniformly continuous**. The function $x^2$ on all of $\mathbb{R}$ is not uniformly continuous (the slope grows without bound), but it is on any closed bounded interval. The Heine–Cantor theorem states that a continuous function on a compact metric space is uniformly continuous.

**Generalisations.** The same pattern defines limits in metric spaces, replacing $|x - a|$ by a distance $d(x,a)$, and in topological spaces by neighbourhoods: $f$ is continuous at $a$ if the preimage of every neighbourhood of $f(a)$ is a neighbourhood of $a$ ([[topology-intro]]). For functions of several variables, $|x - a|$ becomes a norm, and the choice of norm does not matter in finite dimensions.

**Lipschitz bounds.** A function with $|f(x) - f(y)| \le K|x-y|$ satisfies the definition with $\delta = \varepsilon/K$, as in example 1 with $K = 3$. This explicit relation between $\delta$ and $\varepsilon$ is what engineers call a sensitivity or condition number.

**Non-standard analysis.** Robinson (1966) used the compactness theorem of logic to build an ordered field containing infinitesimals, in which "$f$ is continuous at $a$ if infinitely close inputs give infinitely close outputs". Theorems provable this way are also provable in the standard framework, so it is an alternative method, not a different mathematics, although many find it more intuitive.

**Where AI meets it.** The epsilon-ball is exactly how stability of a classifier is stated. A model is stable at an input $x$ with radius $\delta$ if every input within distance $\delta$ of $x$ gets the same label (or an output within $\varepsilon$). The existence of [[adversarial-examples]] says that for ordinary trained networks, $\delta$ can be tiny. Certified-stability methods use Lipschitz bounds, in the sense above, to compute a provable $\delta$ ([[adversarial-training]]). The connection is a direct use of the definition; the limit is that real certifications cover only small radii and simple norms, and can be loose.

?? If $f$ satisfies $|f(x) - f(y)| \le 4|x - y|$ for all $x, y$, which $\delta$ proves continuity at any point for a given $\varepsilon$?
- $\delta = 4\varepsilon$
- *$\delta = \varepsilon/4$
- $\delta = 4$
- None exists.
>> If $|x - y| < \varepsilon/4$ then $|f(x) - f(y)| \le 4|x-y| < \varepsilon$.

## 5
**The frontier (researcher).**

**Alternatives and foundations.** Besides Robinson's non-standard analysis (1966), there are synthetic differential geometry, where nilpotent infinitesimals are used, and constructive analysis (Bishop, 1967), where every existence claim must come with an algorithm. In Bishop's constructive analysis, continuous functions on closed bounded intervals are handled together with a modulus of continuity, a rule producing $\delta$ from $\varepsilon$. A famous consequence of the constructive stance is that one cannot prove every real number is either zero or non-zero. The standard definition remains the common one, and these alternatives are better seen as different foundations than as corrections.

**Proof assistants.** Formalised epsilon-delta proofs are now routine in systems such as Lean (with its mathematics library, mathlib) and Isabelle, which makes the definition a testbed for teaching and for machine proof: the nested quantifiers that students find hard are exactly what proof assistants check mechanically.

**Open directions in the meeting with AI.**

- **Certified stability.** Finding the largest $\delta$ for which a network's output is provably stable at an input is, for general networks, computationally hard, and exact methods scale poorly. Tighter, cheaper certificates are an active area, as is the question of what notion of "close" (the choice of distance) matches human perception.
- **Learning with guarantees.** Models for physical systems are being trained with Lipschitz or smoothness constraints so that the epsilon-delta relationship is known in advance.
- **Teaching.** Whether language models can reliably generate and check epsilon-delta arguments, as a benchmark of rigorous reasoning, is being studied.

**Landmark works.**

- Cauchy, *Cours d'analyse* (1821), the first systematic limit-based treatment.
- Robinson (1966), *Non-standard Analysis*.
- Bishop (1967), *Foundations of Constructive Analysis*.

**Still unknown.** Whether practical networks can be both accurate and certifiably stable at the radii people care about, and what a "close enough" distance should be for images, text and speech.

?? What is a modulus of continuity?
- A formula for the value of a function at a point.
- *A rule that produces a suitable $\delta$ from each $\varepsilon$.
- A name for the largest value of a function.
- The same as the derivative.
>> It makes the epsilon-delta claim explicit by giving the reply $\delta(\varepsilon)$.

@@ continuity
say: A function is continuous if small changes in the input make only small changes in the output, which, on an interval, guarantees that it cannot skip over values.
mixup: Continuous does not mean "smooth" or "has no corners". The graph of $|x|$ has a sharp corner at 0 yet is continuous. Continuity only rules out jumps and gaps, and a function can be continuous everywhere yet have no slope anywhere.
real: Bernard Bolzano proved the intermediate value theorem in 1817, using a careful notion of continuity and, as part of the proof, a property of least upper bounds. Karl Weierstrass presented a function continuous everywhere but differentiable nowhere to the Berlin Academy in 1872, shocking mathematicians who had assumed continuous curves must have slopes.

## 1
Walk along a path from the bottom of a valley at height 0 to a hilltop at height 100 metres. Must you pass through the height 50 metres at some moment? Of course. You cannot teleport past it. Unless you jump, every height between 0 and 100 must be crossed.

Now picture a lift that skips floors: it goes from floor 4 straight to floor 6 and never stops at 5. That is a **jump**. A continuous path has no such skipping.

The same idea works with graphs. If you draw a curve from a point below the axis to a point above it, without lifting your pen, your pen must cross the axis somewhere. You may not know where, but you know that it happens. That is why a continuous curve that starts below zero and ends above zero must cross zero.

Continuity is the promise that small steps in the input give only small steps in the output. No sudden leaps, no missing patches. A graph you can draw without lifting your pen is the everyday picture of it.

?? A temperature reading changes continuously from 3 degrees at dawn to 15 degrees at noon. What must be true?
- It was exactly 9 degrees at some moment only if it rose steadily.
- *At some moment the temperature was exactly 9 degrees.
- It never reached 9 degrees.
- It jumped from 8 to 10.
>> A continuous change cannot skip values, so every value between 3 and 15 is hit.

## 2
**Definition.** A function $f$ is **continuous at a point $a$** if $f(a)$ is defined and

$$\lim_{x\to a} f(x) = f(a).$$

In epsilon-delta form ([[epsilon-delta]]): for every $\varepsilon > 0$ there is $\delta > 0$ such that $|x - a| < \delta$ implies $|f(x) - f(a)| < \varepsilon$. A function is continuous on a set if it is continuous at every point of it ([[function]]).

**Three ways to fail.** At $a$ the function may have a *jump* (the two sides disagree), a *hole* (the limit exists but $f(a)$ is missing or different), or an *infinite blow-up* (as with $1/x$ at 0).

**The big consequence: the intermediate value theorem.** If $f$ is continuous on a closed interval $[a, b]$ and $y$ is any number between $f(a)$ and $f(b)$, then $f(c) = y$ for some $c$ in $[a,b]$. In particular, if $f(a) < 0 < f(b)$ then $f$ has a root in $(a, b)$.

**Why it matters.** Engineers rely on small changes in a setting producing small changes in the result. Root-finding by bisection works because of this theorem. The calculus theorem linking slope and area is stated for continuous functions ([[ftc]]).

**What it is not.** Continuous does not mean differentiable. The graph of $|x|$ has a corner at 0 and is still continuous there. The condition "a closed interval" matters too: $f(x) = 1/x$ is continuous at every point where it is defined, but on $[-1, 1]$ it is not defined at 0, and it goes from $-1$ to $1$ without ever taking the value 0.

**How to think about it.** Continuity is a *local* promise (near each point) that adds up to a *global* guarantee (no skipping on an interval). The global result needs the real numbers to have no gaps ([[completeness-reals]]), which is why the same theorem is false for functions defined only on the rationals. Generalising to maps between shapes, "deforming without tearing" is continuity again ([[topology-intro]]).

?? Why can $f(x) = \frac{1}{x}$ go from $-1$ at $x = -1$ to $1$ at $x = 1$ without ever being 0?
- Because $1/x$ is not continuous anywhere.
- *Because it is not defined at $x = 0$, so it is not continuous on the whole interval $[-1, 1]$.
- Because the theorem is false.
- Because $1/x$ is always positive.
>> The theorem needs continuity on the whole closed interval, and $1/x$ breaks that at 0.

## 3
**Example 1: checking continuity.** Is $f(x) = \begin{cases} x^2 & x \le 1 \\ 2 - x & x > 1\end{cases}$ continuous at 1?

Left: $\lim_{x\to 1^-} x^2 = 1$. Right: $\lim_{x\to 1^+}(2 - x) = 1$. And $f(1) = 1$. All agree, so it is continuous at 1, though it has a corner there.

Change it to $f(x) = x^2$ for $x \le 1$ and $3 - x$ for $x > 1$. The right-hand limit is $2$, but the left-hand one is $1$. There is a jump of size 1, so the function is not continuous at 1. In the language of epsilon-delta, take $\varepsilon = \frac12$: points just right of 1 have values near 2, more than $\frac12$ away from $f(1) = 1$, whatever $\delta$ you try.

**Example 2: bisection finds a root.** Show $x^3 - x - 1 = 0$ has a solution between 1 and 2, then close in on it. Let $f(x) = x^3 - x - 1$, which is continuous because it is a polynomial. $f(1) = -1 < 0$ and $f(2) = 5 > 0$. By the intermediate value theorem a root lies in $(1,2)$. Now halve the interval repeatedly, keeping the half where the sign changes:

| Step | Midpoint | $f$(midpoint) | New interval |
|---|---|---|---|
| 1 | 1.5 | 0.875 (positive) | [1, 1.5] |
| 2 | 1.25 | -0.296875 (negative) | [1.25, 1.5] |
| 3 | 1.375 | 0.224609 (positive) | [1.25, 1.375] |
| 4 | 1.3125 | -0.051514 (negative) | [1.3125, 1.375] |

After 4 steps the root is trapped in an interval of width $\frac{1}{16} = 0.0625$. Continuing gives $1.32472\ldots$. Each step halves the width, so about 20 steps give an interval narrower than one millionth ($2^{-20} \approx 9.5 \times 10^{-7}$).

**Example 3: a continuous function with a wild graph.** $f(x) = x\sin(1/x)$ for $x \ne 0$ and $f(0) = 0$. Since $|\sin| \le 1$, $|f(x) - f(0)| \le |x|$, so $\delta = \varepsilon$ works and $f$ is continuous at 0, even though it oscillates infinitely often near 0 and has no slope there.

**Example 4: a function continuous nowhere.** $D(x) = 1$ if $x$ is rational and $0$ if irrational. In any interval there are both kinds of number, so near every point the values hit both 0 and 1, and $D$ is continuous at no point.

?? Which of these is continuous on the whole real line?
- $1/x$
- The floor function $\lfloor x \rfloor$
- *$x^3 - x$
- The function that is 0 for $x \le 0$ and 1 for $x > 0$
>> Polynomials are continuous everywhere; the others have a hole or a jump.

## 4
**Under the hood (specialist).**

**Theorems and their conditions.**

- **Intermediate value theorem (Bolzano).** $f$ continuous on $[a,b]$ and $y$ between $f(a)$ and $f(b)$ gives $c \in [a,b]$ with $f(c) = y$. *Proof sketch:* suppose $f(a) < y < f(b)$. Let $S = \{x \in [a,b] : f(x) < y\}$. It is non-empty (it contains $a$) and bounded above (by $b$), so it has a least upper bound $c$ ([[completeness-reals]]). Continuity rules out $f(c) < y$ and $f(c) > y$, leaving $f(c) = y$.
- **Extreme value theorem.** A continuous function on a closed bounded interval attains a maximum and a minimum there. It fails on open intervals: $x$ on $(0,1)$ has neither.
- **Uniform continuity.** A continuous function on a closed bounded interval is uniformly continuous (Heine–Cantor), which is what lets Riemann integration work for continuous functions ([[integrals]]).
- **Composition and algebra.** Sums, products, compositions and (where the denominator is not zero) quotients of continuous functions are continuous.

**Stronger forms.** Lipschitz continuity ($|f(x)-f(y)| \le K|x-y|$) gives an explicit $\delta = \varepsilon/K$. Hölder continuity generalises it with an exponent. Differentiable implies continuous, but not the reverse.

**Pathologies.** Weierstrass's function $\sum_{n=0}^{\infty} a^n \cos(b^n \pi x)$ with $0 < a < 1$, $b$ a positive odd integer and $ab > 1 + \frac{3\pi}{2}$ is continuous everywhere and differentiable nowhere. Banach and Mazurkiewicz (1931) showed that in the space of continuous functions on $[0,1]$ with the maximum-distance metric, those that are differentiable at even one point form a very small ("meagre") set. So nowhere-differentiable is the typical case, and the smooth functions of school are the unusual ones. The "popcorn" function (Thomae's function) is continuous exactly at the irrational numbers.

**Topological form.** $f$ is continuous if and only if the preimage of every open set is open. This definition needs no distances ([[topology-intro]]).

**Limits of the tool.** Continuity is a statement about exact real numbers. On a computer, with floating-point numbers ([[floating-point]]), there are finitely many values and the epsilon-delta notion becomes a statement about rounding error and conditioning ([[numerical-error]]).

**Where AI meets it.** Networks with continuous activation functions such as ReLU or tanh compute continuous functions of their input, and the universal approximation theorems say that such networks can approximate any continuous function on a closed bounded region as well as you wish (Cybenko, 1989, for sigmoid networks; Hornik and colleagues, 1989, for a wider class of activation functions, with later work extending the result to ReLU) ([[universal-approx]]). The theorem is about existence, not about how to find the weights or how big the network must be. Discontinuous steps are used on purpose in a few places (hard thresholds, picking the largest score, sampling a token), and they have no useful gradient, which is why training uses smooth stand-ins ([[gradient-descent]]). The analogy to the intermediate value theorem is loose: nothing in training guarantees the network is continuous in its *data*, such as in the words it is given.

?? Which statement about continuity and differentiability is correct?
- Every continuous function is differentiable.
- *Every differentiable function is continuous, but not every continuous function is differentiable.
- Differentiable functions can have jumps.
- They are the same property.
>> $|x|$ is continuous but has no slope at 0; a function with a jump has no slope there either.

## 5
**The frontier (researcher).**

**History.** Early mathematicians took "continuous" to mean "can be drawn in one stroke" and assumed such curves had slopes nearly everywhere. Bolzano (1817) gave a rigorous definition and a proof of the intermediate value theorem. Weierstrass's 1872 example, presented to the Berlin Academy (and published by du Bois-Reymond in 1875), showed intuition had been misleading. Banach and Mazurkiewicz (1931) then showed the "monster" is typical.

**Open and active problems.**

- **Hybrid and switching systems.** Systems that mix continuous change with jumps (a bouncing ball, a thermostat, a controller that switches modes) can show effects such as infinitely many jumps in finite time. Deciding when continuous-time methods remain valid across switches is a research area in control theory and simulation.
- **Lipschitz constants of networks.** The smallest $K$ for which a network satisfies $|f(x)-f(y)| \le K\,|x-y|$ controls its sensitivity to perturbation. Virmaux and Scaman (2018) showed that computing the exact value is NP-hard even for two-layer networks, so practical work relies on upper bounds, which can be loose.
- **Continuity in learning.** How the learned function varies when the training data or the weights change slightly (stability of learning algorithms) is a central question in statistical learning theory, related to generalisation.

**Landmark works.**

- Bolzano (1817), a purely analytic proof of the intermediate value theorem.
- Weierstrass (1872), the continuous nowhere-differentiable function.
- Cybenko (1989), "Approximation by superpositions of a sigmoidal function".

**Meeting with AI.** The approximation theorems say that continuous functions can be approximated; they do not say that useful behaviour such as exact logical reasoning, which is discontinuous at the level of decisions, can be captured by a continuous model with bounded size and learned weights. How continuous networks represent discrete concepts, and where sharp transitions in behaviour (phase-like changes as models scale) come from, is open.

**Still unknown.** Tight, cheap bounds on how sensitive large models are, and a theory that explains why gradient-trained continuous models generalise on discrete tasks.

?? What did Banach and Mazurkiewicz (1931) show?
- That every continuous function has a slope.
- *That, in a precise sense, most continuous functions on an interval are nowhere differentiable.
- That the intermediate value theorem is false.
- That Weierstrass's function was discontinuous.
>> The functions with a slope anywhere form a very small set within the continuous functions.

@@ completeness-reals
say: The real numbers have no gaps: every non-empty set of real numbers that is bounded above has a smallest upper bound, which is what rules out holes like those between fractions.
mixup: Completeness does not mean the reals contain every number you can name, and it is not about "being infinite". The fractions are infinite and dense, yet they have gaps: no fraction squared equals 2. The reals are the number system built so that no such gaps remain.
real: In 1872, Richard Dedekind published *Continuity and Irrational Numbers*, in which he defined real numbers as cuts that split the fractions into a lower and an upper part. He later recalled that he first had the idea in 1858 while preparing a calculus course. The same year, Georg Cantor gave a different construction using sequences of fractions that squeeze together. The two constructions give the same number system.

## 1
Imagine every fraction marked on a number line: halves, thirds, seven-hundredths, all of them. They are packed so tightly that between any two there are more. You might think the line is completely covered.

It is not. Take the number whose square is 2. Fractions can get as close as you like: 1.4, 1.41, 1.414, 1.4142, and so on. But no fraction is exactly right. Pythagoras's followers found that the diagonal of a unit square cannot be written as a fraction. There is a hole in the fraction line exactly where $\sqrt{2}$ sits, and there are infinitely many such holes.

The real numbers are the fractions *plus* everything that fills those holes. Nothing is left out. If you keep making guesses that get closer and closer together, they always home in on a real number that is actually there.

That property, "no holes", is **completeness**. It is what makes the number line behave like a solid line instead of a sieve.

?? What is wrong with the idea that the fractions already cover the whole number line?
- There are too few fractions.
- *Some points, like the length of a unit square's diagonal, are not fractions, so the fractions leave gaps.
- Fractions cannot be added.
- Fractions are all bigger than 1.
>> $\sqrt{2}$ is not a fraction, so the fractions miss it, even though they get arbitrarily close.

## 2
**Definition (least upper bound property).** An *upper bound* of a set $S$ of numbers is a number $u$ with $s \le u$ for every $s$ in $S$. The **supremum** (least upper bound) is the smallest upper bound. The real numbers satisfy:

> Every non-empty set of real numbers that is bounded above has a supremum, which is a real number.

The rational numbers do not. The set $\{q \text{ rational}: q^2 < 2\}$ is non-empty and bounded above (by 2), but has no *rational* least upper bound.

**Why it matters.** Completeness is what makes calculus work. A sequence that is increasing and bounded settles at a limit ([[limit-sequence]]). The intermediate value theorem says a continuous curve cannot skip past a value ([[continuity]]), and the integral of a continuous function exists, because the reals have no gaps ([[integrals]]).

**Where gaps come from.** The numbers that fill the gaps in the fractions are the irrational numbers ([[irrational-numbers]]). Reals = rationals plus irrationals.

**What it is not.** It does not say there is a real number for every *description* (some reals cannot be defined by any finite phrase, because there are uncountably many reals but only countably many phrases). It is also not the same as "dense": the rationals are dense in the reals, which means between any two reals there is a fraction, but they are not complete.

**How to think about it.** Think of two versions of the same property. *Order version:* any bounded set has a supremum. *Sequence version:* any sequence whose terms squeeze together (a Cauchy sequence) has a limit that is also a real number. The two are equivalent in an ordered field that also has the Archimedean property. Mathematicians treat completeness as the single extra rule that turns the fractions into the reals, and every big theorem of one-variable analysis is a consequence of it.

?? Which set of rational numbers is bounded above but has no least upper bound among the rational numbers?
- $\{1, 2, 3\}$
- $\{q : q < 5\}$
- *$\{q : q^2 < 2\}$
- $\{1/n : n = 1, 2, 3, \dots\}$
>> Its least upper bound would have to be $\sqrt2$, which is not rational.

## 3
**Showing the fractions have a gap.** Let $S = \{q \in \mathbb{Q}, q > 0 : q^2 < 2\}$. It is non-empty ($1 \in S$) and bounded above by 2. Claim: no rational $u$ is its least upper bound. Take any positive rational $u$.

*Case $u^2 < 2$.* Then $u$ is not even an upper bound. Define $w = \frac{2u + 2}{u+2}$, which is rational and bigger than $u$ (since $w > u$ means $2u + 2 > u^2 + 2u$, i.e. $u^2 < 2$). Also $w^2 - 2 = \frac{2(u^2 - 2)}{(u+2)^2} < 0$, so $w \in S$ and exceeds $u$.

*Case $u^2 > 2$.* Define $v = \frac{u^2 + 2}{2u}$. It is rational, and smaller than $u$ (since $v < u$ means $u^2 + 2 < 2u^2$, i.e. $u^2 > 2$). Also $v^2 - 2 = \frac{(u^2-2)^2}{4u^2} > 0$, so $v^2 > 2$ and $v > 0$, meaning every member $q$ of $S$ (with $q^2 < 2 < v^2$) satisfies $q < v$. So $v$ is a smaller upper bound.

*Case $u^2 = 2$.* Impossible for a rational number.

In every case $u$ is not the least upper bound. The sequence of improvements is Newton's method: $u = 1.5$ gives $v = \frac{2.25 + 2}{3} = 1.41667$, then $1.414216$, closing in on $\sqrt2$ but never landing on a fraction.

**Using completeness to prove something.** Claim: every bounded increasing sequence converges. Let $a_1 \le a_2 \le \dots$ be bounded above. The set $\{a_n\}$ is non-empty and bounded above, so it has a supremum $L$. Given $\varepsilon > 0$, $L - \varepsilon$ is not an upper bound, so some $a_N > L - \varepsilon$. For every $n \ge N$ we have $L - \varepsilon < a_N \le a_n \le L$, so $|a_n - L| < \varepsilon$. Hence $a_n \to L$ ([[limit-sequence]]).

**A concrete case.** $a_n = 1 - \frac{1}{n}$ is increasing and bounded by 1. Its supremum is 1, and indeed $a_n \to 1$.

**Another consequence: nested intervals.** Intervals $[a_n, b_n]$ each inside the previous one have at least one real number in common. With fractions only, this fails: take the intervals $[1.4, 1.5]$, $[1.41, 1.42]$, $[1.414, 1.415]$ and so on, which shrink onto $\sqrt2$ and so share no rational number.

?? Why does $\{a_n\}$ with $a_n = 1 - \frac{1}{n}$ have supremum 1?
- Because 1 is a member of the set.
- *Because 1 is an upper bound, and any smaller number is eventually exceeded by terms of the sequence.
- Because the sequence is decreasing.
- Because the set has no upper bound.
>> No term equals 1, yet 1 is the smallest number that is at least every term.

## 4
**Under the hood (specialist).**

**Equivalent forms.** For an ordered field (such as $\mathbb{Q}$ or $\mathbb{R}$), the following are linked. The least upper bound property implies: the Archimedean property (no number exceeds every whole number), the monotone convergence theorem, the nested interval property, the Bolzano–Weierstrass theorem and Cauchy completeness. Some of these need the Archimedean property to go back: *Cauchy completeness plus the Archimedean property* is equivalent to the least upper bound property. Non-Archimedean ordered fields can be Cauchy-complete without being complete in the order sense.

**Uniqueness.** Up to a unique order-preserving field isomorphism, there is exactly one complete ordered field, namely $\mathbb{R}$. So the axioms (field, order, completeness) pin the real numbers down completely.

**Constructions.** *Dedekind cuts* (1872): a real is a pair of sets of rationals, lower and upper, with the lower set non-empty, closed downward and without a largest element. *Cauchy sequences* (Cantor, 1872; Méray, 1869): a real is an equivalence class of Cauchy sequences of rationals, where two are equivalent if their difference tends to 0. Both yield a complete ordered field.

**What completeness buys.** Intermediate and extreme value theorems; existence of the Riemann integral for continuous functions; the Heine–Borel theorem (a subset of $\mathbb{R}$ is compact if and only if it is closed and bounded); the existence of $\sqrt{2}$, $\pi$ and $e$ as limits. Measure theory is built on sets of reals and uses these facts ([[measure-theory]]).

**Cardinality.** $\mathbb{R}$ is uncountable (Cantor, 1874; the diagonal argument 1891), while the rationals are countable. Whether any set has size strictly between them is the continuum hypothesis, shown independent of the usual axioms of set theory (Gödel, 1940, and Cohen, 1963), so it can neither be proved nor refuted from them.

**Computable reals.** Turing (1936) defined computable real numbers: those whose decimal digits a program can produce. They are countably many, so almost all reals are not computable, and they form a field that is not complete in the sense above. Equality of computable reals is undecidable.

**Where AI meets it.** The match with machine learning is a warning more than a link. Computers use floating-point numbers ([[floating-point]]), a finite set of rationals with gaps between neighbours, so none of the theorems that need completeness hold literally for computed values. The continuous mathematics behind training (gradients, limits of iterations) is a model of what happens, and the mismatch is why rounding error and stability must be analysed separately ([[numerical-error]]). Another real link is in logic: reasoning about real numbers is a standard test for automated provers, and real-closed-field decision procedures (Tarski, announced in 1930s and published 1948) can settle statements about polynomial inequalities, though at high cost ([[theorem-proving]]). The idea is not itself used inside neural networks.

?? Which statement about the real numbers is correct?
- Every ordered field is complete.
- *Up to isomorphism there is exactly one complete ordered field, the real numbers.
- The rationals are complete but not dense.
- The real numbers are countable.
>> The axioms of an ordered field plus the least upper bound property determine $\mathbb{R}$ uniquely.

## 5
**The frontier (researcher).**

**History.** Greek mathematicians knew of incommensurable lengths. The need for a rigorous account of the continuum became pressing in the 19th century, as Bolzano, Cauchy and Weierstrass made analysis rigorous. Dedekind (1872) and Cantor (1872) supplied constructions, and Hilbert's axiomatisation of geometry (*Grundlagen der Geometrie*, first published 1899) came to include completeness as an axiom for the line.

**Open and alternative approaches.**

- **Reverse mathematics.** Which set-existence assumptions are needed to prove which theorems about the reals? Simpson's *Subsystems of Second Order Arithmetic* (1999) shows, for example, that the monotone convergence theorem is equivalent, over a weak base system, to arithmetical comprehension (ACA$_0$). That gives a precise measure of how much "completeness" strength a theorem uses.
- **Constructive analysis.** Bishop (1967) develops analysis in which reals come with a rate of convergence, so statements about them are about algorithms. In such systems some classical consequences of completeness, such as the full intermediate value theorem, hold only in weakened forms.
- **Other number systems.** Non-standard analysis (Robinson, 1966) adds infinitesimals, giving an ordered field that is not Archimedean. The surreal numbers (Conway) form a very large ordered field. Whether alternatives like these give better foundations or just different ones is argued over by logicians.
- **The continuum.** The size of $\mathbb{R}$ is still not settled by set-theoretic axioms. Projects such as Woodin's work on "ultimate L" aim to find natural new axioms that decide the continuum hypothesis, and the outcome is open and contested.

**Landmark works.**

- Dedekind (1872), *Stetigkeit und irrationale Zahlen*.
- Cantor (1874), the first proof that the reals are uncountable.
- Simpson (1999), *Subsystems of Second Order Arithmetic*.

**Meeting with AI.** Formalising analysis in proof assistants has pushed the idea into code: libraries such as mathlib in Lean define the reals as a complete ordered field and prove the theorems above. A live question is whether language models can produce correct proofs that depend on delicate completeness arguments, and how such proofs are best checked.

**Still unknown.** Whether a natural new axiom will settle the continuum hypothesis, and what the "right" foundation for the continuum is.

?? Over a weak base system, which theorem did reverse mathematics show to be equivalent to ACA$_0$ (arithmetical comprehension)?
- The pigeonhole principle.
- *The monotone convergence theorem for sequences of real numbers.
- The binomial theorem.
- The mean value theorem for polynomials.
>> Simpson's analysis shows that proving that every bounded monotone sequence converges needs exactly that set-existence strength.

@@ convergence-series
say: An infinite sum can still be finite: the series converges if its running totals settle on a value, and tests like the ratio test often tell you when.
mixup: Terms shrinking to zero is necessary but not sufficient. The harmonic series 1 + 1/2 + 1/3 + ... has terms tending to 0, yet its total grows without bound. And the order of terms can matter: some series can be rearranged to give any total you like.
real: In the 14th century Nicole Oresme showed that the harmonic series diverges by grouping terms: 1/3 + 1/4 is more than 1/2, the next four terms more than 1/2, and so on, so the total passes any limit. In 1735 Leonhard Euler found that the sum of the reciprocals of the squares equals $\pi^2/6$, solving a problem posed in 1650 that had defeated Jakob Bernoulli and others.

## 1
You walk to a wall. In the first minute you cover half the distance, in the next minute half of what remains, then half again, and so on forever. You add up the pieces: $\tfrac12 + \tfrac14 + \tfrac18 + \dots$. There are infinitely many steps, yet you never go past the wall, and the pieces add to exactly 1, the whole distance.

An endless list of numbers can add up to a finite total, provided the pieces shrink fast enough.

But shrinking is not always enough. Try adding $1 + \tfrac12 + \tfrac13 + \tfrac14 + \dots$. Each piece is smaller than the last, yet you can show the total grows past 100, past a million, past any number you name. It just does so very slowly. After 1,000,000 terms the total is only about 14.4.

So an endless sum either **converges** (settles on a finite value) or **diverges** (it does not). The art is telling which, without adding forever.

?? Which endless sum adds to a finite total?
- $1 + 1 + 1 + 1 + \dots$
- $1 + \tfrac12 + \tfrac13 + \tfrac14 + \dots$
- *$\tfrac12 + \tfrac14 + \tfrac18 + \tfrac1{16} + \dots$
- $1 + 2 + 3 + 4 + \dots$
>> Halving each time makes the pieces shrink fast enough to total exactly 1.

## 2
**Definition.** For a sequence $a_1, a_2, a_3, \dots$, the **partial sums** are $S_N = a_1 + a_2 + \dots + a_N$. The series $\sum_{n=1}^{\infty} a_n$ **converges** to $S$ if the sequence of partial sums has limit $S$ ([[limit-sequence]]). Otherwise it **diverges**. An infinite sum is not a sum in the usual sense. It is defined as the limit of finite sums.

**The first example.** A geometric series $\sum a r^n$ with $|r| < 1$ converges, and diverges otherwise ([[series-sums]]).

**A necessary condition.** If $\sum a_n$ converges then $a_n \to 0$. The reverse is false: the harmonic series has $\frac1n \to 0$ and diverges.

**Useful tests.**

- **Comparison.** If $0 \le a_n \le b_n$ and $\sum b_n$ converges, then $\sum a_n$ converges.
- **Ratio test.** Let $L = \lim |a_{n+1}/a_n|$. If $L < 1$ the series converges (absolutely); if $L > 1$ it diverges; if $L = 1$ the test says nothing.
- **p-series.** $\sum \frac{1}{n^p}$ converges when $p > 1$ and diverges when $p \le 1$.
- **Alternating series test.** If terms alternate in sign, shrink in size and tend to 0, the series converges.

**Why it matters.** Taylor series write functions as infinite sums, and are only useful where they converge ([[taylor]]). In physics and signal processing, infinite series represent waves and fields. In computing, the question of whether an infinite process settles is the question of whether a method works.

**What it is not.** It is not an ordinary sum that you could finish with enough time. And "converges" does not say how quickly.

**How to think about it.** Split the question in two: do the terms shrink fast enough, and does the order matter? Experts compare any new series to a familiar one, geometric for exponential decay, $p$-series for power decay, and use the test that matches.

?? A series has terms that tend to 0. What can you conclude?
- It converges.
- It diverges.
- *Nothing yet: it might converge (like $\sum 1/n^2$) or diverge (like $\sum 1/n$).
- Its sum is 0.
>> Terms tending to 0 is necessary for convergence, but not sufficient.

## 3
**Example 1: ratio test.** Does $\sum_{n=1}^\infty \frac{n}{2^n}$ converge? The ratio is $\frac{a_{n+1}}{a_n} = \frac{(n+1)/2^{n+1}}{n/2^n} = \frac{n+1}{2n} \to \frac12$. Since $\frac12 < 1$, it converges. The value is exactly 2, from the formula $\sum n x^n = \frac{x}{(1-x)^2}$ at $x = \frac12$: $\frac{0.5}{0.25} = 2$. Partial sums: $\frac12 = 0.5$, $0.5 + 0.5 = 1$, $1 + 0.375 = 1.375$, $1.375 + 0.25 = 1.625$, $1.625 + 0.15625 = 1.78125$, creeping towards 2.

**Example 2: harmonic series diverges.** Group the terms:

$$1 + \frac12 + \underbrace{\left(\frac13 + \frac14\right)}_{> \frac12} + \underbrace{\left(\frac15 + \cdots + \frac18\right)}_{> \frac12} + \underbrace{\left(\frac19 + \cdots + \frac1{16}\right)}_{> \frac12} + \cdots$$

Each bracket exceeds $\frac12$ (the first: $\frac13 + \frac14 = \frac{7}{12} > \frac12$). There are infinitely many brackets, so the total passes any bound. Reaching a total of 10 needs over 12,000 terms; reaching 20 needs over 250 million.

**Example 3: p-series.** $\sum \frac1{n^2}$ converges (comparison with $\frac{1}{n(n-1)}$, which telescopes). Its value is $\frac{\pi^2}{6} \approx 1.6449$. After 1,000,000 terms the partial sum is $1.644933\ldots$, just $10^{-6}$ short.

**Example 4: alternating series.** $1 - \frac12 + \frac13 - \frac14 + \dots$ converges, by the alternating series test, to $\ln 2 \approx 0.6931$. After 100,000 terms the partial sum is $0.693142$. This series is only *conditionally* convergent: the version with all signs positive diverges.

**A shock: rearranging.** Rearrange the alternating harmonic series by taking two positive terms then one negative: $1 + \frac13 - \frac12 + \frac15 + \frac17 - \frac14 + \dots$. It converges to $\frac32 \ln 2 \approx 1.0397$ instead. The order changed the sum. This cannot happen when the series converges *absolutely*, that is, when $\sum |a_n|$ also converges.

?? Using the ratio test, what happens to $\sum \frac{3^n}{n!}$?
- It diverges because $3^n$ is large.
- *It converges, because the ratio $\frac{3}{n+1}$ tends to $0 < 1$.
- The ratio test fails because the limit is 1.
- It converges only if $n$ is even.
>> The ratio of consecutive terms is $\frac{3}{n+1} \to 0$, which is below 1.

## 4
**Under the hood (specialist).**

**Absolute and conditional convergence.** $\sum a_n$ converges absolutely if $\sum |a_n|$ converges; this implies convergence. A series that converges but not absolutely converges conditionally. **Riemann's rearrangement theorem:** if a series of real numbers converges conditionally, then for any target (any real number, or $\pm\infty$) there is a rearrangement of its terms that sums to it. Absolutely convergent series can be rearranged freely without changing the sum.

**More tests.** *Root test:* with $L = \limsup |a_n|^{1/n}$, converges if $L < 1$, diverges if $L > 1$, inconclusive at 1. *Integral test:* if $f$ is positive, continuous and decreasing on $[1,\infty)$, then $\sum f(n)$ and $\int_1^\infty f(x)\,dx$ both converge or both diverge (so $\sum \frac{1}{n \ln n}$ diverges, very slowly). *Cauchy condensation, Dirichlet's test, Abel's test* handle subtler cases. The ratio and root tests give no information when $L = 1$, which is exactly the situation for $p$-series.

**Cauchy criterion.** $\sum a_n$ converges if and only if for every $\varepsilon > 0$ there is $N$ with $\left|\sum_{k=m+1}^{n} a_k\right| < \varepsilon$ for all $n > m \ge N$. This needs completeness of the reals ([[completeness-reals]]).

**Power series.** $\sum c_n (x - x_0)^n$ has a radius of convergence $R = 1/\limsup |c_n|^{1/n}$: it converges for $|x - x_0| < R$ and diverges for $|x - x_0| > R$, with the boundary needing separate checks. For $\frac{1}{1+x^2} = \sum (-1)^n x^{2n}$, $R = 1$, even though the function is smooth at every real $x$: convergence is limited by the singularities at $x = \pm i$, points you can only see in the complex plane ([[complex-analytic]]).

**The zeta function.** $\zeta(s) = \sum_{n\ge1} n^{-s}$ converges for real $s > 1$ (and for complex $s$ with real part above 1). Euler (1735) found $\zeta(2) = \pi^2/6$, and more generally $\zeta(2k)$ is a rational multiple of $\pi^{2k}$. Riemann (1859) continued $\zeta$ to the rest of the complex plane, and the Riemann hypothesis, that the non-trivial zeros all have real part $\frac12$, is open.

**Numerics.** Summing a slowly converging series directly is wasteful: $\sum 1/n^2$ has tail about $1/N$ after $N$ terms, so one million terms gives only six digits. Use acceleration (Euler–Maclaurin, Richardson, Aitken) or exploit structure. Floating-point addition order also matters ([[numerical-error]]).

**Where AI meets it.** In reinforcement learning, the return is a discounted series $\sum \gamma^t r_t$ that converges because $\gamma < 1$ makes it dominated by a geometric series ([[reinforcement]]). The softmax denominator in language models is a finite sum; infinite sums appear in theory, for instance in Taylor-expansion arguments about how small changes in weights affect loss ([[taylor]]) and in analysis of infinitely wide networks. The links are real but specialised: practical code only ever adds finitely many terms, and truncation error must be estimated.

?? Why can the alternating harmonic series be rearranged to give a different sum?
- Because it diverges.
- *Because it converges only conditionally, and Riemann's theorem lets such series be rearranged to any target.
- Because rearranging adds new terms.
- Because the sum of its absolute values is finite.
>> The sum of absolute values is infinite, so convergence depends on the order.

## 5
**The frontier (researcher).**

**History.** Archimedes summed geometric series by exhaustion; Oresme (about 1350) proved the harmonic series diverges; Euler (1735) solved the Basel problem, finding $\sum 1/n^2 = \pi^2/6$ by treating a power series as if it were a polynomial, a bold step that was later justified. Riemann's 1854 habilitation work (published 1867) studied trigonometric series and contained the rearrangement theorem. Cauchy (1821) gave the first systematic convergence tests.

**Open problems.**

- **Irrationality of values of zeta.** Apéry (1978) proved that $\zeta(3)$ is irrational. Whether $\zeta(5)$ is irrational is unknown, though Rivoal (2000) showed that infinitely many odd zeta values are irrational. Whether the Euler–Mascheroni constant $\gamma = \lim\left(\sum_{k=1}^n \frac1k - \ln n\right)$ is irrational is also open.
- **The Riemann hypothesis.** A statement about where a series' analytic continuation vanishes, and one of the Millennium Prize Problems.
- **Convergence in practice.** Divergent series are still used: asymptotic series in physics give excellent approximations when truncated at the right term, even though they diverge. Making sense of such series (resummation, Borel summation, resurgence) is an active area, linked to quantum field theory.
- **Summation methods.** Methods such as Cesàro and Abel summation assign values to some divergent series in a consistent way; when and why they are physically meaningful is discussed.

**Landmark works.**

- Euler (1735), the sum of reciprocal squares.
- Riemann (1859), "On the number of primes less than a given magnitude", introducing the zeta function in the complex plane.
- Apéry (1978), irrationality of $\zeta(3)$.

**Meeting with AI.** Machine learning is used to search for conjectures about series and constants: the Ramanujan Machine project (Raayoni and colleagues, 2021) searched for new continued fraction formulas for constants. Their outputs are conjectures that then need proofs. Another live question is how to analyse training as a series of small steps whose total effect converges: stochastic approximation theory (Robbins and Monro, 1951) gives conditions on step sizes ([[learning-rate]]).

**Still unknown.** Whether $\zeta(5)$ is irrational, how to give honest error bars for sums of asymptotic series, and how to prove conjectured series identities found by computer search.

?? What did Apéry prove in 1978?
- The Riemann hypothesis.
- *That $\zeta(3) = \sum 1/n^3$ is irrational.
- That the harmonic series converges.
- That $\pi$ is irrational.
>> Apéry's surprise result settled the irrationality of $\zeta(3)$; the case of $\zeta(5)$ is still open.

@@ ftc
say: Finding the area under a curve and finding a slope are opposite operations: differentiating an area function gives back the curve.
mixup: The area under a curve is not found by adding up thin strips in practice. The theorem says you can instead find any function whose slope is the curve, and subtract its values at the two ends. Also, the area function is a different thing from the curve it is built from.
real: Isaac Newton and Gottfried Leibniz each developed calculus, Newton in the 1660s and Leibniz in the 1670s and 1680s, and each knew that finding areas and finding slopes are inverse operations. Isaac Barrow, Newton's teacher, had stated a geometric form of the link in his lectures of 1670. A bitter priority dispute between the followers of Newton and Leibniz ran for decades.

## 1
You drive a car and watch the speedometer. The speedometer shows your speed at each moment, the slope of your distance travelled. Now suppose you only have the speedometer record and want to know how far you went. You can add up speed times time over each tiny slice of the trip. That is an area: the area under the speed graph.

Here is the link. Distance is what you get by adding up the speedometer readings, and speed is how fast the distance is changing. Going from distance to speed is finding a slope. Going from speed to distance is finding an area. They undo each other.

If your speed is steady at 60 km per hour for 2 hours, the area under the graph is a rectangle, $60 \times 2 = 120$ km. If you had known only the distance at the start and the end, 0 km and 120 km, you could have worked out the same thing by subtracting.

That is the **main theorem of calculus**: to total up a changing quantity, you can find a function whose rate of change is the quantity, and subtract its start from its end.

?? If you know a car's distance at the start and end of a trip, which is the quickest way to find the total travelled?
- Add up the speed readings every second.
- *Subtract the starting distance from the final distance.
- Multiply the final speed by the time.
- Guess the average speed.
>> Distance is the function whose slope is speed, so the area under speed equals the change in distance.

## 2
**Two ideas.** The **derivative** of $F$ at $x$ is its slope, the limit of $\frac{F(x+h) - F(x)}{h}$ as $h \to 0$ ([[derivative]]). The **definite integral** $\int_a^b f(x)\,dx$ is the (signed) area under the graph of $f$ between $a$ and $b$, defined as a limit of sums of thin strips ([[integrals]]). Both are limits ([[limit-sequence]]).

**Statement.** Let $f$ be continuous on $[a, b]$.

1. **Part 1.** The area function $F(x) = \int_a^x f(t)\,dt$ is differentiable on $(a,b)$, and $F'(x) = f(x)$.
2. **Part 2.** If $G$ is any function with $G' = f$ on $[a,b]$ (an *antiderivative* of $f$), then
$$\int_a^b f(x)\,dx = G(b) - G(a).$$

**Why it matters.** It turns a hard job (adding infinitely many thin strips) into an easy one (finding an antiderivative and subtracting). Physics uses it to get distance from speed and energy from force. Engineers total changing quantities such as flow, charge or cost over time.

**What it is not.** It does not say every function has an antiderivative you can write in a neat formula: $e^{-x^2}$ has one, but not one built from the usual functions. It also does not say area and slope are "the same". They are *inverse* operations, like squaring and square-rooting.

**How to think about it.** The area gathered up to $x$ grows at a rate equal to the height of the curve at $x$. A thin extra strip at $x$ has width $h$ and height about $f(x)$, so the area gains about $f(x)h$, and dividing by $h$ gives back $f(x)$. The hypothesis of continuity is what makes "height about $f(x)$" safe ([[continuity]]).

?? What is $\int_0^3 x^2\,dx$, using an antiderivative of $x^2$?
- 3
- 6
- *9
- 27
>> $G(x) = x^3/3$ has slope $x^2$, so the integral is $G(3) - G(0) = 9 - 0 = 9$.

## 3
**Why Part 1 is true (picture).** Let $F(x)$ be the area under $f$ from $a$ to $x$. Moving from $x$ to $x + h$ adds a thin strip whose area lies between $h \cdot (\text{smallest height})$ and $h \cdot (\text{largest height})$ on that strip. So

$$\frac{F(x+h) - F(x)}{h}$$

lies between the smallest and largest heights of $f$ on $[x, x+h]$. Because $f$ is continuous, both extremes tend to $f(x)$ as $h \to 0$, so the quotient does too, and $F'(x) = f(x)$.

**Numerical check.** Take $f(x) = x^2$ on $[0,1]$. The exact area is $\frac13 = 0.3333$. Using $n$ right-hand strips:

| Strips $n$ | Sum of right-hand strips |
|---|---|
| 4 | 0.46875 |
| 10 | 0.385 |
| 100 | 0.33835 |

These approach $0.3333$ as the strips get thinner, and the antiderivative $\frac{x^3}{3}$ gives the answer at once: $\frac13 - 0 = \frac13$. For $n = 100$ the right sum is $\frac{1}{100^3}\sum_{k=1}^{100} k^2 = \frac{100 \cdot 101 \cdot 201}{6 \cdot 10^6} = 0.33835$ ✓ (the formula for the sum of squares appears in [[series-sums]]).

**Example 1: distance from speed.** A car has speed $v(t) = 2t + 1$ metres per second, for $0 \le t \le 4$. An antiderivative of $v$ is $s(t) = t^2 + t$. Distance travelled $= s(4) - s(0) = 20 - 0 = 20$ metres. Check by area: the graph is a trapezoid with heights 1 and 9 and width 4, area $\frac{1 + 9}{2} \cdot 4 = 20$ ✓.

**Example 2: a sine.** $\int_0^{\pi} \sin x\,dx$. An antiderivative is $-\cos x$ (its slope is $\sin x$). So the area is $-\cos\pi - (-\cos 0) = 1 + 1 = 2$.

**Example 3: Part 1 with a twist.** Let $H(x) = \int_0^{x^2} \sin t\,dt$. The upper limit is $x^2$, so use the chain rule: $H'(x) = \sin(x^2) \cdot 2x$. At $x = 1$: $H'(1) = 2\sin 1 \approx 1.683$.

**Example 4: signed area.** $\int_{-1}^{1} x\,dx = \frac{1}{2} - \frac12 = 0$. Area below the axis counts as negative, so equal regions on each side cancel.

?? What is $\frac{d}{dx}\int_0^x \cos(t^2)\,dt$?
- $\sin(x^2)$
- $-2x\sin(x^2)$
- *$\cos(x^2)$
- $\cos(x)$
>> By Part 1 of the theorem, the derivative of the area function is the integrand at $x$.

## 4
**Under the hood (specialist).**

**Precise statements and conditions.** *Part 1:* if $f$ is continuous on $[a,b]$ (continuity is sufficient, not necessary) then $F(x)=\int_a^x f$ is differentiable on $(a,b)$ with $F' = f$; at any point where $f$ is merely integrable but discontinuous, $F$ is continuous but its derivative may differ from $f$ or fail to exist. *Part 2:* if $f$ is Riemann integrable on $[a,b]$ and $G$ is differentiable with $G' = f$ throughout $[a,b]$, then $\int_a^b f = G(b) - G(a)$. The proof of Part 2 uses the mean value theorem on each subinterval of a partition: $G(x_i) - G(x_{i-1}) = f(c_i)\,(x_i - x_{i-1})$ for some $c_i$, and summing gives a Riemann sum equal to $G(b) - G(a)$, whatever the partition.

**Lebesgue's version.** For Lebesgue integrals, if $f$ is integrable on $[a,b]$ then $F(x) = \int_a^x f$ is differentiable at almost every $x$ with $F' = f$ (Lebesgue's differentiation theorem, 1904). The exact condition for $G(b) - G(a) = \int_a^b G'$ is that $G$ be *absolutely continuous*. The Cantor function is continuous and has derivative 0 almost everywhere, yet rises from 0 to 1, so the theorem fails for it: continuity alone is not enough ([[measure-theory]]).

**Higher dimensions.** The theorem generalises to the Stokes theorem: $\int_{\Omega} d\omega = \int_{\partial \Omega} \omega$. The gradient theorem, Green's, divergence and Stokes's classical theorems are special cases. In the complex plane, contour integrals of analytic functions depend only on endpoints ([[complex-analytic]]).

**Numerical integration.** In practice we rarely find antiderivatives. Methods: trapezoid rule (error $O(h^2)$), Simpson's rule (error $O(h^4)$ for smooth functions), Gauss–Legendre quadrature (exact for polynomials up to degree $2n-1$ with $n$ points), adaptive quadrature, and Monte Carlo for high dimensions, with error $O(1/\sqrt{N})$ whatever the dimension ([[monte-carlo]]). SciPy: `scipy.integrate.quad`.

```python
from scipy.integrate import quad
import numpy as np
val, err = quad(np.sin, 0, np.pi)   # about 2.0, error estimate ~2e-14
```

**Differentiation and noise.** Differentiating numerically amplifies noise, while integrating smooths it, so the two directions have very different stability ([[numerical-error]]).

**Where AI meets it.** Three direct links. First, [[autodiff]] computes exact derivatives of programs by the chain rule ([[backprop]]), while the theorem is what lets losses defined as integrals (expectations over a continuous distribution) be differentiated and estimated. Second, *integrated gradients* (Sundararajan, Taly and Yan, 2017) explains a model's prediction by integrating its gradient along a straight path from a baseline input to the real input; by the theorem the attributions sum exactly to the change in the model's output between the baseline and the input. Third, [[ode-basics|differential equation]] layers: neural ODEs (Chen, Rubanova, Bettencourt and Duvenaud, 2018) define a network's depth as the integral of a learned rate of change, solved by numerical integrators. The honest limit: the discrete networks that dominate practice have no integrals in them; the theorem enters through analysis and tools, not the forward pass.

?? Integrated gradients attribute a prediction by integrating gradients from a baseline to the input. What does the theorem guarantee?
- That attributions are always positive.
- *That the attributions sum to the difference between the model's output at the input and at the baseline.
- That the model is linear.
- That the baseline is the best possible.
>> Integrating a derivative along a path gives the change in the function, which is Part 2 along the path.

## 5
**The frontier (researcher).**

**History.** Barrow (1670) gave a geometric statement linking tangents and areas; Newton (1660s, published later) and Leibniz (1684 and 1686) made it a calculus. Cauchy (1823) gave the first rigorous proof for continuous functions, and Riemann (1854, published 1867) and Lebesgue (1902 and 1904) widened the class of functions the integral and the theorem cover.

**Open and active problems.**

- **Automatic differentiation of integrals and discontinuities.** When a program contains branches, sampling or discrete choices, derivatives of expectations need special estimators (pathwise or score-function methods). Getting unbiased, low-variance gradients through discrete steps is an active research topic ([[policy-gradient]]).
- **Differentiating through solvers.** Differentiating through an ODE solver or an optimisation can be done by storing the path or by solving a second equation backwards (the adjoint method). Trade-offs between memory, accuracy and speed are still being studied.
- **Integration in high dimensions.** Exact integration is hopeless beyond a few dimensions. Monte Carlo has dimension-free rates but slow convergence; quasi-Monte Carlo and learned importance samplers improve this under conditions that are not fully understood.
- **Symbolic integration.** The Risch algorithm (1969) decides whether an elementary antiderivative exists for a broad class of functions. Software handles many cases; learned models have also been trained to integrate expressions (Lample and Charton, 2019), with proofs of correctness still requiring separate checking.

**Landmark works.**

- Barrow, *Lectiones geometricae* (1670).
- Lebesgue (1904), *Leçons sur l'intégration et la recherche des fonctions primitives*.
- Griewank and Walther, *Evaluating Derivatives* (2nd edition, 2008), the standard text on automatic differentiation.

**Meeting with AI.** Models are now used to approximate integrals and solutions of differential equations (physics-informed networks), and to tune solvers. Open: how to certify the numerical error of such learned integrators, and how to trade accuracy for speed in simulation.

**Still unknown.** Fully general, cheap and unbiased gradients through discrete randomness, and guaranteed error bounds for learned integration.

?? What does Lebesgue's differentiation theorem (1904) say?
- Every continuous function is differentiable.
- *If $f$ is Lebesgue-integrable, then $\int_a^x f$ has derivative $f$ at almost every $x$.
- Antiderivatives always exist in closed form.
- Integrals are not needed for areas.
>> It extends Part 1 of the theorem beyond continuous functions, to almost every point.

@@ eulers-formula
say: Raising e to an imaginary power gives a point going round the unit circle, so e to the i theta equals cosine of theta plus i times sine of theta.
mixup: The formula is not a coincidence or a mysterious trick. It follows when you extend the exponential function to complex numbers using its power series, and it says that multiplying by $e^{i\theta}$ turns a point by the angle $\theta$, measured in radians.
real: Leonhard Euler stated the formula in his book *Introductio in analysin infinitorum* (1748). The English mathematician Roger Cotes had found a related result in logarithmic form by 1712, though his work was not published in his lifetime, so the history is not a clean single discovery. The special case with $\theta = \pi$, $e^{i\pi} + 1 = 0$, is often called Euler's identity.

## 1
Picture a point on a circle of radius 1, starting at the right-hand side, at the spot (1, 0). Now spin it anticlockwise, and track its position. After a quarter turn it is at the top, (0, 1). After a half turn it is on the left, (-1, 0). After a full turn it is back where it started.

Euler's formula says there is a single, simple expression that gives the position after turning by an angle $\theta$: it is $e^{i\theta}$. Here $e$ is the famous number 2.718..., and $i$ is the imaginary number with $i^2 = -1$. We read a position as a pair: the left-right coordinate (the cosine of the angle) and the up-down coordinate (the sine). On the plane where the up-down axis is the "imaginary" one, the point is written $\cos\theta + i\sin\theta$.

So raising $e$ to an imaginary power does not make the number grow. It makes the number *rotate*. That is why waves, circles and exponentials turn out to be connected, and why the formula is used wherever something goes round and round.

?? Where is the point $e^{i\theta}$ when $\theta$ is half a turn ($\pi$ radians)?
- At (1, 0), where it started.
- At the top, (0, 1).
- *On the left, at (-1, 0).
- At the origin, (0, 0).
>> Half a turn takes the point from the right-hand side of the circle to the left-hand side.

## 2
**Statement.** For any real number $\theta$ (measured in radians, [[radians]]),

$$e^{i\theta} = \cos\theta + i\sin\theta.$$

Here $i^2 = -1$, and a complex number $x + iy$ is a point $(x, y)$ in the plane ([[complex-numbers]]). The number $e^{i\theta}$ always has size 1, because $\cos^2\theta + \sin^2\theta = 1$, so it lies on the unit circle.

**Special cases.** $\theta = 0$: $e^{0} = 1$. $\theta = \frac{\pi}{2}$: $e^{i\pi/2} = i$. $\theta = \pi$: $e^{i\pi} = -1$, so $e^{i\pi} + 1 = 0$. $\theta = 2\pi$: $e^{2\pi i} = 1$.

**Polar form.** Any non-zero complex number can be written $re^{i\theta}$, with $r$ its distance from the origin and $\theta$ its angle. Multiplying two such numbers multiplies the sizes and adds the angles: $r_1e^{i\theta_1}\cdot r_2e^{i\theta_2} = r_1r_2\,e^{i(\theta_1+\theta_2)}$. That is why multiplication by $e^{i\theta}$ is a rotation.

**Why it matters.** Electrical engineers describe alternating currents as rotating arrows. Audio and radio software analyses signals as sums of rotating waves ([[fourier]]). Physicists describe quantum states and light waves this way. The exponential function ([[exp-log]]) is joined to angles ([[radians]]) by one line.

**What it is not.** It is not a definition of $\cos$ and $\sin$ in terms of anything circular; it is a *consequence* once $e^z$ is defined for complex $z$. And it is not true if the angle is in degrees: $e^{i\cdot 180}$ is not $-1$.

**How to think about it.** Think of $e^{i\theta}$ as a clock hand of length 1. As $\theta$ increases at a steady rate the hand turns at a steady rate. The real part, the cosine, traces a wave as the hand's shadow moves along the horizontal axis, and the imaginary part, the sine, is the shadow on the vertical axis. Waves are shadows of rotation.

?? Why must the angle in $e^{i\theta}$ be in radians?
- Because degrees are not numbers.
- *Because the formula is built from the power series of $\cos$ and $\sin$, which only take their usual form when the angle is in radians.
- Because radians are always whole numbers.
- It does not matter.
>> The series $\theta - \theta^3/3! + \dots$ for the sine is correct only when $\theta$ is in radians.

## 3
**Why it is true (series).** The exponential has the power series $e^{z} = 1 + z + \frac{z^2}{2!} + \frac{z^3}{3!} + \dots$ Put $z = i\theta$ and use $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, and so on:

$$e^{i\theta} = 1 + i\theta - \frac{\theta^2}{2!} - i\frac{\theta^3}{3!} + \frac{\theta^4}{4!} + i\frac{\theta^5}{5!} - \dots$$

Collect the real and imaginary parts:

$$\underbrace{\left(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \dots\right)}_{\cos\theta} + i\underbrace{\left(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \dots\right)}_{\sin\theta}.$$

**Checking numerically.** Take $\theta = 1$. $\cos 1 = 0.5403$ and $\sin 1 = 0.8415$. The first terms of the series: real part $1 - 0.5 + 0.0417 - 0.0014 = 0.5403$; imaginary part $1 - 0.1667 + 0.0083 - 0.0002 = 0.8414$ (adding the next term, $+0.0000028$, brings this to $0.84147$). ✓

**Example 1: a power.** Compute $(1 + i)^8$. Write $1 + i$ in polar form: size $\sqrt{2}$, angle $\frac{\pi}{4}$ (45 degrees). So $(1+i)^8 = (\sqrt2)^8 e^{i\cdot 8\pi/4} = 16\,e^{2\pi i} = 16$. Check by squaring: $(1+i)^2 = 2i$, $(2i)^2 = -4$, $(-4)^2 = 16$ ✓.

**Example 2: roots of one.** The cube roots of 1 are $e^{2\pi i k/3}$ for $k = 0, 1, 2$. For $k = 1$: $\cos 120^\circ + i\sin 120^\circ = -\frac12 + i\frac{\sqrt3}{2}$. Cube it: the angle is $3 \times 120^\circ = 360^\circ$, which gives 1 ✓.

**Example 3: the angle-addition formulas for free.** $e^{i(\alpha+\beta)} = e^{i\alpha}e^{i\beta}$. The left side is $\cos(\alpha+\beta) + i\sin(\alpha+\beta)$. The right is $(\cos\alpha + i\sin\alpha)(\cos\beta + i\sin\beta)$, which expands to $(\cos\alpha\cos\beta - \sin\alpha\sin\beta) + i(\sin\alpha\cos\beta + \cos\alpha\sin\beta)$. Comparing real and imaginary parts gives the two familiar formulas for $\cos(\alpha+\beta)$ and $\sin(\alpha+\beta)$.

**Example 4: a wave from a spinning arrow.** The real part of $e^{i\omega t}$ is $\cos\omega t$, a wave with frequency $\omega/2\pi$ cycles per second. Two waves of the same frequency add by adding the arrows, which is much easier than adding cosines directly.

?? What is $e^{i\pi/2}$?
- 1
- $-1$
- *$i$
- $-i$
>> A quarter turn from (1, 0) lands at (0, 1), which is the number $i$.

## 4
**Under the hood (specialist).**

**Definitions.** For complex $z$, $e^z := \sum_{n\ge0} z^n/n!$, which converges for every $z$ (infinite radius of convergence, by the ratio test, [[convergence-series]]). It satisfies $e^{z+w} = e^ze^w$ (from multiplying the series, which is legitimate as the series converge absolutely) and $\frac{d}{dt}e^{at} = ae^{at}$ for complex $a$. Equivalently, $e^z = \lim_{n\to\infty}(1 + z/n)^n$. Euler's formula follows by splitting the series into even and odd powers, as in depth 3. Alternatively, one can define $\cos$ and $\sin$ as solutions of the equation $y'' = -y$ and observe that $e^{i\theta}$ solves it ([[ode-basics]]).

**Periodicity and logarithms.** $e^{z + 2\pi i} = e^z$. So the complex logarithm is **multivalued**: $\log z = \ln|z| + i(\arg z + 2\pi k)$ for any integer $k$. A principal branch must be chosen, which brings the discontinuity along the negative real axis familiar from `numpy.log` and `cmath.log`. Complex powers inherit this: $i^i = e^{i\log i} = e^{-\pi/2 - 2\pi k}$, whose principal value is about $0.2079$.

**De Moivre.** $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ for integers $n$, immediate from $(e^{i\theta})^n = e^{in\theta}$.

**Fourier connection.** The discrete Fourier transform of $x_0, \dots, x_{N-1}$ is $X_k = \sum_{n=0}^{N-1} x_n\,e^{-2\pi i kn/N}$. The $N$ complex numbers $\omega^k$ with $\omega = e^{-2\pi i/N}$ are equally spaced on the unit circle and are orthogonal: $\sum_{n}\omega^{kn} = 0$ unless $k$ is a multiple of $N$. The fast algorithm of Cooley and Tukey (1965) computes the transform in $O(N\log N)$ operations instead of $O(N^2)$; Gauss had used a similar idea around 1805 ([[fourier]]).

```python
import numpy as np
theta = 0.7
print(np.exp(1j*theta), np.cos(theta) + 1j*np.sin(theta))  # same value
print(abs(np.exp(1j*theta)))                               # 1.0
```

**Error and caution.** Floating-point $e^{i\pi}$ comes out as $-1 + 1.2\times 10^{-16}\,i$, not exactly $-1$, because $\pi$ is not exactly representable ([[floating-point]]).

**Where AI meets it.** Two real uses. First, transformers need to know word order ([[positions]]). The original sinusoidal position encodings (Vaswani and colleagues, 2017) give each position a vector of sines and cosines at geometrically spaced frequencies, which are the real and imaginary parts of rotating arrows. Second, rotary position embeddings (Su and colleagues, 2021, "RoFormer") pair up coordinates of each query and key vector, treat each pair as a complex number, and multiply it by $e^{im\theta_j}$, where $m$ is the token's position. The inner product of two rotated vectors then depends only on the *difference* of positions, because $e^{im\theta}\overline{e^{in\theta}} = e^{i(m-n)\theta}$. That is Euler's formula used as a design tool. Where the analogy is loose: the network itself works with real numbers, and the complex form is a convenient description of a rotation of 2D pairs.

?? Why does rotating a query by $e^{im\theta}$ and a key by $e^{in\theta}$ give an inner product depending on $m - n$?
- Because $m$ and $n$ are always equal.
- *Because multiplying one by the conjugate of the other leaves a single rotation by the angle difference $(m-n)\theta$.
- Because rotations are removed in the dot product.
- Because the angles are in degrees.
>> $e^{im\theta}\overline{e^{in\theta}} = e^{i(m-n)\theta}$, so only the position difference remains.

## 5
**The frontier (researcher).**

**History.** Cotes (early 1710s), Euler (1748) and later Wessel (1797) and Argand (1806), who gave the geometric picture of complex numbers as points in a plane, together made the formula part of the foundations of complex analysis ([[complex-analytic]]). Contested points of priority are mostly about who first wrote the logarithmic or exponential form, not about the mathematics.

**Open problems around $e$, $\pi$ and $i$.**

- **Transcendence.** The Gelfond–Schneider theorem (1934) shows that $e^{\pi}$ is transcendental, because it equals $(-1)^{-i}$. It is not known whether $e + \pi$ or $e\pi$ is rational, though at least one of them is irrational. Whether $\pi^e$ is irrational is also unknown.
- **Schanuel's conjecture.** A far-reaching statement about the algebraic independence of numbers like $e^{\alpha}$. If true it would settle many of these questions at once. It remains unproved.
- **Complex-valued learning.** Whether networks with complex weights and activations have real advantages over real ones is debated. Trabelsi and colleagues (2018, "Deep Complex Networks") gave building blocks and reported competitive results on some audio and image tasks, but the benefit over real networks of the same size is not established as general.

**Where the idea is heading.** Rotations as a core design element: rotary embeddings extend the same idea to longer contexts by rescaling frequencies, and how to choose frequencies so that models read much longer inputs than they trained on is an active research question. In quantum computing, state amplitudes are complex numbers whose phases $e^{i\phi}$ carry the computation, and the quantum Fourier transform uses the same roots of unity as the discrete transform ([[qft]]). In signal processing, learned replacements for fixed Fourier bases are studied.

**Landmark works.**

- Euler, *Introductio in analysin infinitorum* (1748).
- Cooley and Tukey (1965), "An algorithm for the machine calculation of complex Fourier series".
- Su, Lu, Pan, Murtadha, Wen and Liu (2021), "RoFormer: Enhanced transformer with rotary position embedding".

**Still unknown.** Whether Schanuel's conjecture holds, whether $e+\pi$ is irrational, and what the best geometric structure for encoding position in sequence models turns out to be.

?? What does the Gelfond–Schneider theorem (1934) show about $e^{\pi}$?
- That $e + \pi$ is rational.
- *That it is transcendental.
- That $\pi$ is the root of a polynomial.
- That Euler's formula is false for large angles.
>> Since $e^{\pi} = (-1)^{-i}$, the Gelfond–Schneider theorem proves it transcendental.
