@@ similarity
say: Once things are vectors, "how alike are they?" becomes a measurable question: how close they sit, or how much they point the same way.
mixup: Similarity is not one thing. Distance and cosine can disagree: two vectors pointing the same way but of different length are identical by angle and far apart by distance. Pick the measure that matches what you mean.
real: In the 1960s and 70s Gerard Salton and colleagues built the SMART retrieval system at Harvard and then Cornell. It turned each document and each query into a vector of word weights and ranked documents by the angle between vectors. Salton, Wong and Yang described this vector space model in 1975. Modern search by meaning is the same idea with learned vectors in place of word counts.

## 1
Imagine every song you know placed on a huge map. Songs that sound alike sit close together: two sleepy piano pieces are neighbours, a thrash-metal track is far across the map. To suggest a song you might like, a friend only has to look at what is near the ones you already love.

Now picture it differently. Instead of asking "how far apart are two songs?", you stand at the centre of the map and ask "are those two songs in the same direction from me?" A quiet jazz tune and a loud jazz tune might be far apart in volume but point the same way in style.

Both questions are ways of measuring **similarity**. Once anything, a song, a photo, a sentence, has been turned into a list of numbers, you can answer "how alike are these two?" with simple arithmetic.

?? Two songs have the same style but one is much louder. Which kind of measure says they are alike?
- Only the straight-line distance between them.
- *The direction they point from the centre of the map.
- Neither can compare them.
- The number of letters in their titles.
>> Direction ignores size, so the same style at different loudness still points the same way.

## 2
**Similarity** is a number that says how alike two [[vector|vectors]] are. There are two main families.

- **Distance**: how far apart the points sit. Small distance means similar. The usual one is the straight-line (Euclidean) distance.
- **Angle**: how much the two arrows point the same way. The usual measure is **cosine similarity**, which is 1 when they point the same way, 0 when they are at right angles and -1 when they point opposite ways.

A third, the **dot product**, mixes both: it grows with alignment and with length.

**Why it matters.** Search by meaning, "more like this" recommendations, spotting duplicate photos and matching a face to a stored face all work by turning things into vectors and comparing them. It is the working end of an [[embedding]].

**What it is not.** It is not a measure of truth or quality, only of closeness in whatever space the numbers came from. If the vectors were built badly, the similarity will be too.

**How to think about it.** Similarity needs two things: a [[vector]] to hold the thing, and a rule for comparing. The rule is where you decide what "alike" means. Downstream, [[neighbours]] finds the closest items, [[attention]] uses dot products to decide which words matter to each other, and [[recommenders]] and [[dedup]] depend on it directly. The geometry of lengths and angles is made precise in [[norms]].

?? What does a cosine similarity of 0 mean?
- The vectors are identical.
- The vectors point in opposite directions.
- *The vectors are at right angles: no shared direction.
- One vector has length zero.
>> Cosine is the cosine of the angle between the arrows, and cos 90 degrees is 0.

## 3
Take four vectors in the plane: $a = (3, 4)$, $b = (6, 8)$, $c = (4, 3)$ and $d = (-3, -4)$.

**Dot product**: multiply matching entries and add. $a \cdot b = 3\cdot 6 + 4 \cdot 8 = 50$.

**Length**: $|a| = \sqrt{3^2 + 4^2} = 5$, $|b| = 10$, $|c| = 5$, $|d| = 5$.

**Cosine similarity**:

$$\cos(a, b) = \frac{a \cdot b}{|a|\,|b|}$$

| Pair | Dot product | Cosine | Straight-line distance |
|---|---|---|---|
| a and b | 50 | 50 / (5 × 10) = 1.00 | $\sqrt{9 + 16} = 5.0$ |
| a and c | 24 | 24 / 25 = 0.96 | $\sqrt{1 + 1} \approx 1.41$ |
| a and d | -25 | -25 / 25 = -1.00 | $\sqrt{36 + 64} = 10$ |

Read the first two rows carefully. By cosine, $b$ is a perfect match for $a$ (same direction, just twice as long). By distance, $c$ is much closer to $a$ than $b$ is. Neither is wrong: they answer different questions. For text, length often reflects how long the document is, not what it is about, so cosine is the usual choice.

**A useful shortcut.** If you scale every vector to length 1, cosine similarity equals the plain dot product, and squared distance becomes $2 - 2\cos$. The two measures then give the same ranking.

?? In the table, which pair has cosine similarity 1 although they are 5 apart?
- a and c
- a and d
- *a and b
- None of them.
>> b is a scaled copy of a, so the angle is zero even though the points are not close.

## 4
```python
import numpy as np

def cosine(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

# Normalise once, then similarity is a dot product
X = np.random.randn(100_000, 384).astype("float32")
X /= np.linalg.norm(X, axis=1, keepdims=True)
q = X[0]
scores = X @ q                       # cosine of q with every row
top10 = np.argsort(-scores)[:10]
```

Normalising once is the standard trick: one matrix multiplication scores a query against everything.

**Choosing a measure.**

| Measure | Sensitive to length? | Typical use |
|---|---|---|
| Cosine | No | Text and image embeddings |
| Dot product | Yes | Recommenders, attention, models trained for it |
| Euclidean | Yes | Clustering, low-dimensional data |
| Jaccard | Not applicable (sets) | Overlap of word sets, deduplication |

**Rule of thumb.** Use whatever the embedding model was trained with. Many sentence-embedding models are trained for cosine; some are trained for the dot product, and swapping them changes results.

**Scale.** Comparing a query with every vector costs time proportional to the collection. A million 1,024-dimension float32 vectors take about 4 GB, and exact search is about a billion multiplications per query. Libraries such as FAISS, and [[vector-search|vector search]] indexes, give up a little accuracy to answer in milliseconds ([[ann]]).

**Failure modes.** In very many dimensions, most pairs look about equally far apart ([[curse-dim]]). Some items become "hubs" that appear near everything. Always check a handful of results by eye.

?? Why normalise vectors to length 1 before a big search?
- It makes the vectors shorter to store.
- *Cosine similarity then equals a plain dot product, which one matrix multiplication computes.
- It removes noise from the text.
- It turns vectors into words.
>> For unit vectors, $a\cdot b$ is exactly the cosine, so the whole comparison is a fast matrix product.

## 5
**What is "similar"?** Steck, Ekanadham and Kallus (2024) showed that in regularised linear embedding models, cosine similarities can be arbitrary, set by training choices such as the regularisation and by rescalings that leave the model's predictions unchanged. Their warning: cosine on learned vectors is not automatically a meaningful notion of similarity.

**Contrastive learning.** CLIP (Radford and colleagues, 2021) trained an image encoder and a text encoder so that matching pairs have high cosine similarity and mismatched pairs low. Similarity became the training signal, not only a way to read out the result. See also [[metric-learning]].

**Search at scale.** Johnson, Douze and Jégou described FAISS (published 2017, journal version 2019), a library for similarity search over billions of vectors on GPUs. It is now a standard tool in retrieval systems.

**Agent memory.** Agents store past events as vectors and fetch the nearest ones. Nearest is not always most useful: recency, importance and relationships between memories also matter, and no single measure covers them.

**Hubness.** Radovanović and colleagues (2010) documented that in high dimensions some points become neighbours of a disproportionate number of others, which can distort rankings.

Open: how to build similarity that matches human judgement of "relevant", how to compare across different embedding models, and what to do when "alike" depends on the question being asked.

?? What did Steck and colleagues (2024) warn about?
- Cosine similarity cannot be computed on a GPU.
- *Cosine similarity of learned embeddings can be arbitrary, depending on training choices that do not change the model's predictions.
- Embeddings should never be normalised.
- Euclidean distance is always better.
>> Similarity is only as meaningful as the space the vectors came from.

@@ matrix
say: A matrix is a grid of numbers that turns one vector into another, and every layer of a neural network is one.
mixup: A matrix is not just a table of data. When you multiply by it, it acts: it stretches, rotates or mixes the vector you feed it. The same grid can be read as storage or as a machine.
real: In 1969 Volker Strassen showed that two 2 by 2 matrices can be multiplied with 7 multiplications instead of the obvious 8. Applied again and again to blocks, it beats the school method for large matrices: the cost grows like $n^{2.81}$ rather than $n^3$. In 2022 DeepMind's AlphaTensor, a reinforcement-learning system, searched for such tricks automatically and found new ones for some sizes.

## 1
Think of a machine with a row of input dials and a row of output dials. Each output dial is set by a recipe: "take two parts of dial 1, none of dial 2, one part of dial 3, and add them up." Each output has its own recipe.

Write all the recipes as a grid: one row per output, one column per input. That grid is a **matrix**. Feed in a row of numbers and the machine mixes them by the recipes and gives you a new row.

A photo editor does this when it changes the colours of every pixel. A map app does it when it rotates and zooms. A neural network does it thousands of times, with recipes it has learned.

?? What does one row of the grid describe?
- The final answer.
- *The recipe for one output: how much of each input to mix in.
- The name of the machine.
- The order in which to press the dials.
>> Each row says how much of every input goes into that output.

## 2
A **matrix** is a rectangular grid of numbers. Its main job is to act on a [[vector]]: an $m \times n$ matrix takes a vector with $n$ numbers and gives back one with $m$. Multiplying is mixing: each output is a weighted sum of the inputs, with the weights from one row.

It is a [[function]] with a special shape. Doubling the input doubles the output, and adding two inputs adds their outputs. This "linear" property is why matrices are so easy to analyse and so fast to compute.

Where you meet it: every layer of a neural network multiplies by a matrix, so one answer from a large language model takes billions of such multiplications. [[gpu|GPUs]] exist largely to do this quickly.

**What it is not.** It is not a single number, and the order of multiplication matters: $AB$ is usually not $BA$.

**How to think about it.** Picture a matrix as a transformation of space: stretching, turning, squashing. Chain two transformations and you multiply their matrices. That is the whole idea of depth: a [[layer]] is a matrix plus a bend, stacked many times. The same view leads to [[vector-spaces]] (a matrix changes the directions you describe things in), [[projection]], [[jacobian|the Jacobian]] (slopes arranged as a matrix) and cheap adaptation by [[lora]].

?? If matrix $A$ is 3 by 2, what does it take in and give out?
- Takes 3 numbers, gives 2.
- *Takes 2 numbers, gives 3.
- Takes 3, gives 3.
- It takes in no numbers.
>> Three rows mean three outputs; two columns mean two inputs.

## 3
Let

$$A = \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}, \qquad x = \begin{pmatrix} 1 \\ 2 \end{pmatrix}.$$

**Matrix times vector.** Each output is a row dotted with the input:

- first output: $2\cdot 1 + 0 \cdot 2 = 2$
- second output: $1 \cdot 1 + 3 \cdot 2 = 7$

So $Ax = (2, 7)$.

**Matrix times matrix.** Let $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Entry $(i, j)$ of $AB$ is row $i$ of $A$ dotted with column $j$ of $B$:

$$AB = \begin{pmatrix} 2\cdot1+0\cdot0 & 2\cdot1+0\cdot1 \\ 1\cdot1+3\cdot0 & 1\cdot1+3\cdot1 \end{pmatrix} = \begin{pmatrix} 2 & 2 \\ 1 & 4 \end{pmatrix}.$$

**Check that multiplying matrices means chaining.** $Bx = (1+2, 2) = (3, 2)$. Then $A(Bx) = (2\cdot 3, 3 + 3\cdot 2) = (6, 9)$. And $(AB)x = (2\cdot 1 + 2\cdot 2,\ 1 + 4\cdot 2) = (6, 9)$. Same answer.

**Order matters.** $BA = \begin{pmatrix} 3 & 3 \\ 1 & 3 \end{pmatrix}$, which is not $AB$.

**A neural-network layer** is $y = Wx + b$ followed by a bend. If $W$ is 4,096 by 4,096, it holds about 16.8 million numbers, and applying it to one vector takes $2 \times 4096 \times 4096 \approx 33.5$ million arithmetic operations (one multiply and one add per entry).

?? Using the example, what is $Ax$ for $x = (1, 2)$?
- (3, 5)
- (2, 6)
- *(2, 7)
- (7, 2)
>> First output is 2·1 + 0·2 = 2; second is 1·1 + 3·2 = 7.

## 4
```python
import torch
W = torch.randn(4096, 4096, dtype=torch.float16, device="cuda")
x = torch.randn(32, 4096, dtype=torch.float16, device="cuda")  # a batch of 32 vectors
y = x @ W.T          # one matrix multiplication handles the whole batch
```

**Counting the cost.** Multiplying an $m\times k$ matrix by a $k \times n$ one takes about $2mkn$ operations. A rule of thumb for transformers: each token costs about 2 operations per parameter, so a 7-billion-parameter model needs roughly 14 billion operations per token ([[flops]]).

**Why GPUs.** Matrix multiplication is regular and parallel: thousands of output entries can be computed independently. Modern GPUs have dedicated units for small matrix blocks (NVIDIA calls them tensor cores) running at low precision ([[mixed-precision]]).

**Performance is about memory, not just arithmetic.** A matrix multiplication reuses each number many times, so it can keep chips busy. A matrix times a single vector reuses nothing and waits on memory. This is why writing text one token at a time is slow, while batching many requests together is cheap ([[batching]], [[memory-hierarchy]]).

**Libraries.** BLAS (the long-standing standard), cuBLAS on NVIDIA GPUs, and compilers that fuse several steps into one pass ([[compilers]]).

**Failure modes.** Shapes that do not match (the most common bug: print `.shape` constantly); precision loss in 16-bit sums; and forgetting that $AB \ne BA$ when composing transformations.

?? Why is applying a big matrix to many vectors at once more efficient than one vector at a time?
- The answers are always more accurate.
- *Each loaded weight is reused for every vector in the batch, so the chip waits less for memory.
- It uses less electricity per number.
- The matrix gets smaller.
>> Reuse of loaded weights turns a memory-bound job into one that keeps the arithmetic units busy.

## 5
**Faster multiplication.** Strassen (1969) opened the question of how fast matrices can be multiplied; the best known exponent has crept down to about 2.37 through a line of theoretical papers. Those methods are too complex to beat ordinary multiplication at practical sizes. Fawzi and colleagues (2022) trained AlphaTensor, which found new multiplication schemes for specific small sizes, in some cases beating the best known counts, including over finite fields. Whether such schemes will change real GPU kernels is still being studied.

**Hardware.** Because most compute in AI is matrix multiplication, chips are built around it: systolic arrays in Google's TPUs (Jouppi and colleagues, 2017) and tensor cores in GPUs. Research also covers analogue and optical matrix multipliers, trading precision for energy.

**Structured matrices.** Full matrices are expensive, so researchers use ones with structure: low-rank ([[low-rank]], [[lora]]), sparse, or butterfly-shaped. Dao and colleagues (2022) proposed structured "Monarch" matrices as a hardware-friendly replacement for dense ones.

**Cheaper numbers.** Training with 8-bit and lower-precision matrix products is now routine at large labs, with ongoing work on keeping accuracy.

Open: whether the true complexity of matrix multiplication is close to $n^2$, whether learned layers can be replaced by cheaper structured ones without losing quality, and how far hardware can specialise before models change shape.

?? What did Strassen's 1969 result show?
- Matrices cannot be multiplied faster than $n^3$.
- *Two 2 by 2 matrices can be multiplied with 7 multiplications instead of 8, which gives a faster method for large matrices.
- Multiplication order never matters.
- Matrices are only useful for images.
>> Reusing the saving recursively on blocks lowers the cost from $n^3$ to about $n^{2.81}$.

@@ chain-rule
say: When one quantity affects a second, which affects a third, the total sensitivity is found by multiplying the sensitivities along the chain.
mixup: The chain rule does not add the rates, it multiplies them. And it is a rule about derivatives, not a procedure peculiar to neural networks: backpropagation is just this rule applied efficiently to a network.
real: In 1986 David Rumelhart, Geoffrey Hinton and Ronald Williams published "Learning representations by back-propagating errors" in Nature. It showed that the chain rule, applied backwards through a network's layers, tells every weight how much it contributed to the error. That paper helped bring neural networks back to attention. Similar ideas had appeared earlier, for example in the 1970 master's thesis of Seppo Linnainmaa and in Paul Werbos's 1974 thesis.

## 1
A bicycle has pedals, a chain, a wheel. Suppose one turn of the pedals turns the back wheel 3 times, and each turn of the wheel carries you 2 metres. How far do you travel per pedal turn? 3 × 2 = 6 metres.

You did not add 3 and 2. You multiplied, because each step scales the one before it.

Now suppose you want to know how much a small push on the pedals changes your position, with several gears in between. You multiply the effect of each link: pedals to chain, chain to wheel, wheel to road. That is the **chain rule**.

A neural network is a very long bicycle chain. Each layer passes the effect on to the next. To find how a tiny change in an early weight changes the final error, you multiply the effects along the whole chain.

?? Pedals turn the wheel 3 times per turn, and the wheel carries you 2 metres per turn. How far per pedal turn?
- 5 metres
- *6 metres
- 1.5 metres
- 2 metres
>> Chained effects multiply: 3 × 2 = 6.

## 2
The **chain rule** says: if $y$ depends on $u$, and $u$ depends on $x$, then the [[derivative]] of $y$ with respect to $x$ is the product of the two derivatives:

$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}.$$

Each factor says "if the input moves a tiny bit, how much does the output move?". Multiply the factors and you get the overall rate.

**Why it matters.** A neural network is a long chain of simple functions ending in a single number, the [[loss]]. To improve the network we need the slope of the loss with respect to every weight ([[gradient]]). The chain rule gives this, one link at a time, and that procedure is [[backprop]].

**What it is not.** It is not about changing the order of steps, and it does not apply to a sum (for a sum, rates add). It also does not give you a number by itself; it tells you how to combine rates you can already compute.

**How to think about it.** Sensitivities along a path multiply; sensitivities across separate paths add. When a weight affects the loss through several routes, you multiply along each route and add the routes. Every deep-learning framework relies on this ([[autodiff]]), it generalises to many outputs through [[jacobian|Jacobians]], and when many numbers shrink along a long chain you get [[vanishing|vanishing gradients]].

?? If $y = u^2$ and $u = 3x + 1$, what is $dy/dx$?
- $2u + 3$
- *$2u \cdot 3 = 6(3x+1)$
- $u^2 \cdot 3$
- $6$
>> Multiply the two rates: $dy/du = 2u$ and $du/dx = 3$.

## 3
**One function, worked.** $y = (3x + 1)^2$. Let $u = 3x + 1$, so $y = u^2$.

- $dy/du = 2u$
- $du/dx = 3$
- $dy/dx = 2u \cdot 3 = 6(3x + 1)$

At $x = 1$: $u = 4$ and the slope is $24$. Check numerically: at $x = 1$, $y = 16$; at $x = 1.001$, $u = 4.003$ and $y = 16.024009$. The change is $0.024009$ over $0.001$, which is $24.009$. Close to 24, as expected.

**A tiny network.** One input, two weights, squared error:

$$h = w_1 x, \quad y = w_2 h, \quad L = (y - t)^2.$$

Take $x = 2$, $w_1 = 0.5$, $w_2 = 3$, target $t = 4$.

Forward: $h = 1$, $y = 3$, $L = 1$.

Backward, one link at a time:

| Link | Value |
|---|---|
| $\partial L / \partial y = 2(y - t)$ | $-2$ |
| $\partial y / \partial h = w_2$ | $3$ |
| $\partial h / \partial w_1 = x$ | $2$ |
| $\partial L / \partial w_1$ = product | $-2 \cdot 3 \cdot 2 = -12$ |
| $\partial L / \partial w_2 = (-2) \cdot h$ | $-2$ |

Take a step against the slope with learning rate 0.01: $w_1 = 0.5 + 0.12 = 0.62$ and $w_2 = 3.02$. Now $h = 1.24$, $y = 3.7448$ and $L \approx 0.065$. The loss fell from 1 to about 0.065.

?? In the tiny network, why is $\partial L/\partial w_1$ equal to $-12$?
- It is the sum $-2 + 3 + 2$.
- *It is the product of the links along the path: $-2 \times 3 \times 2$.
- It is just the error, $y - t$.
- It is the value of $w_1$ times 24.
>> The loss reaches $w_1$ through $y$ and $h$, so the three rates are multiplied.

## 4
```python
import torch
x = torch.tensor(2.0)
w1 = torch.tensor(0.5, requires_grad=True)
w2 = torch.tensor(3.0, requires_grad=True)
t = torch.tensor(4.0)

L = (w2 * (w1 * x) - t) ** 2
L.backward()                 # applies the chain rule through the recorded steps
print(w1.grad, w2.grad)      # tensor(-12.) tensor(-2.)
```

**With many values.** When a layer has many inputs and outputs, the "derivative" becomes a matrix of slopes, and the chain rule multiplies matrices ([[jacobian]]). Frameworks do not build those matrices. They multiply a vector by them going backwards, which costs a small multiple of one forward pass ([[autodiff]]).

**Memory cost.** To run backwards you need the values from the forward pass. Storing them is why training needs much more memory than answering. **Gradient checkpointing** stores fewer and recomputes the rest ([[grad-checkpointing]]).

**Failure modes.**

- **Vanishing**: the sigmoid's slope is at most 0.25, so ten layers can shrink a gradient by $0.25^{10} \approx 10^{-6}$ ([[vanishing]]). Residual connections, careful initialisation and ReLU-like activations help.
- **Exploding**: factors above 1 multiply into huge numbers. Gradient clipping is the standard fix ([[grad-clipping]]).
- **Non-differentiable steps**: rounding or picking the largest value has slope zero or undefined. Use a smooth substitute, or a trick such as the straight-through estimator.

**Debugging habit.** Compare autograd's answer with a numerical slope on a few weights. It catches most mistakes in hand-written gradients.

?? Why does training use more memory than answering a question?
- Training uses more words.
- *The backward pass needs the intermediate values from the forward pass, so they must be kept.
- The chain rule needs a bigger model.
- Answering never uses memory.
>> Each link's slope depends on values computed going forward.

## 5
**Origins.** The reverse-order chain rule was described by Linnainmaa (1970) and for neural networks by Werbos (1974); Rumelhart, Hinton and Williams (1986) showed it learns useful internal representations.

**Is backpropagation how brains learn?** Probably not as written: it needs exact backward signals and the same weights used in both directions. Lillicrap and colleagues (2016) found that random fixed feedback weights still let a network learn, loosening the requirement. Hinton (2022) proposed the Forward-Forward algorithm, which replaces the backward pass with two forward passes, one on real data and one on negative data. Neither matches backprop on large tasks.

**Gradients without a backward pass.** Baydin and colleagues (2022) proposed "forward gradients": estimate the slope from a random direction using forward-mode differentiation, saving memory at the price of noisier estimates.

**Zeroth-order methods.** Malladi and colleagues (2023) showed that large language models can be fine-tuned using only forward passes, in a method called MeZO, with far less memory than backprop.

Open: whether a learning rule that is local, biologically plausible and as efficient as backprop exists, and whether we can train giant models without storing every activation.

?? What did Hinton's Forward-Forward proposal (2022) try to avoid?
- Using any data at all.
- *Sending signals backwards through the network.
- Using more than one layer.
- Having a loss function.
>> It trains each layer with two forward passes, so no backward chain is needed.

@@ exp-log
say: Some things grow by multiplying, not adding; a logarithm counts how many times you multiplied, which turns huge ranges into simple steps.
mixup: A logarithm is not a mysterious function; it is the question "how many times do I multiply?" The log of a product is the sum of the logs. Neither exponential growth nor logs are slow or fast by themselves: the log grows slowly, the exponential grows ferociously.
real: John Napier published his tables of logarithms in 1614. Astronomers, who spent days multiplying long numbers by hand, could now turn each multiplication into an addition by looking up logs. Slide rules, which Edmund Gunter and William Oughtred developed soon after, used the same idea with lengths on a stick, and engineers used them until pocket calculators arrived in the 1970s.

## 1
Fold a sheet of paper in half: 2 layers. Again: 4. Again: 8. Each fold doubles the pile, it does not add one more. After 10 folds you would have 1,024 layers, after 20 over a million, after 42 enough to reach the Moon (if you could really fold that far).

That is **growth by multiplying**: money with interest, a virus spreading, a model's score improving each time you double the data.

Now flip the question. Someone says "the pile is 1,024 layers thick". How many folds? You count the doublings: 10. That counting is a **logarithm**.

Logs matter because multiplying growth quickly gets huge or tiny, too big to draw or compare. Counting doublings squeezes enormous ranges into small, readable numbers: 10, 20, 30 instead of 1,024, 1,048,576 and 1,073,741,824.

?? A pile doubles with each fold. After 10 folds it has 1,024 layers. What is the logarithm (base 2) of 1,024?
- 1,024
- 2
- *10
- 512
>> The log counts the doublings, and it took 10 of them.

## 2
An **exponential** multiplies repeatedly: $2^n$ is 2 multiplied by itself $n$ times. A **logarithm** is the inverse: $\log_2 N$ is the number of times you must multiply 2 to reach $N$. Both are [[function|functions]], and each undoes the other.

$$\log_b(x \cdot y) = \log_b x + \log_b y$$

Products become sums, which is why logs once powered slide rules and why they matter to machines.

A special base shows up everywhere: $e \approx 2.718$. The function $e^x$ has the remarkable property that its slope at each point equals its height. The log with base $e$ is the **natural log**, written $\ln$.

**Why it matters in AI.**

- [[softmax]] raises $e$ to each score so all become positive.
- Training scores a model by the log of the probability it gave the right answer ([[surprise]], [[cross-entropy]]).
- [[scaling|Scaling laws]] show model quality improving in straight lines on log-log charts.
- The [[sigmoid]] and [[mle|maximum likelihood]] rely on both.

**What it is not.** Logs are not defined for zero or negative numbers, and "exponential growth" does not mean "fast" in the first few steps: $2^n$ starts out slowly.

**How to think about it.** Logs turn multiplying into adding, and ranges that span many orders of magnitude into something you can plot and compare. That one trick explains why so many AI formulas have a log in them.

?? What does $\log_2 8 + \log_2 16$ equal?
- 24
- 12
- *7
- 128
>> $3 + 4 = 7$, and $2^7 = 128 = 8 \times 16$.

## 3
**Counting multiplications.** $2^1, 2^2, 2^3 \dots$ gives 2, 4, 8, 16, 32, 64, 128, 256, 512, 1,024.

| $N$ | $\log_2 N$ | $\log_{10} N$ (approx.) |
|---|---|---|
| 8 | 3 | 0.90 |
| 1,000 | about 9.97 | 3 |
| 1,024 | 10 | about 3.01 |
| 1,000,000 | about 19.93 | 6 |

**Multiplying with adding.** To compute $8 \times 16$: $\log_2 8 = 3$, $\log_2 16 = 4$, add to get 7, undo with $2^7 = 128$.

**Doubling time.** Money grows 7% a year. The doubling time is $\ln 2 / \ln 1.07 \approx 0.693 / 0.0677 \approx 10.2$ years. The old shortcut "rule of 70" gives $70 / 7 = 10$ years.

**Changing base.** $\log_b x = \ln x / \ln b$. So $\log_2 1000 = 6.908 / 0.693 \approx 9.97$.

**Why logs rescue computers.** Suppose a model gives probability 0.1 to each of 1,000 tokens in a passage. The probability of the whole passage is $0.1^{1000} = 10^{-1000}$, far below the smallest number a 32-bit float can hold (about $10^{-45}$), so it rounds to zero. Add the logs instead: $1000 \times \ln 0.1 \approx -2302.6$. That is a perfectly ordinary number.

?? A model gives probability 0.1 to each of 1,000 tokens. Why add logs rather than multiply probabilities?
- Logs are more accurate on paper.
- *The product $10^{-1000}$ underflows to zero in floating point, but the sum of logs is about -2302.6.
- Adding is always faster than dividing.
- Logs make the probabilities larger.
>> Summing logs keeps tiny quantities inside the range computers can represent.

## 4
```python
import numpy as np

def softmax(z):
    z = z - z.max()                 # shift so the largest score is 0: no overflow
    e = np.exp(z)
    return e / e.sum()

def logsumexp(z):
    m = z.max()
    return m + np.log(np.exp(z - m).sum())

z = np.array([1000.0, 1001.0, 1002.0])
print(softmax(z))                   # fine
print(np.exp(z))                    # inf: float64 overflows near exp(709)
```

**The log-sum-exp trick.** In 32-bit floats, $e^{89}$ already overflows (the limit is near $3.4 \times 10^{38}$, about $e^{88.7}$). Subtracting the largest score first changes nothing mathematically, because the shift cancels in the ratio, and keeps every exponent at or below zero. Libraries such as PyTorch do this inside `softmax`, `log_softmax` and `cross_entropy`; always use their fused versions rather than writing `log(softmax(x))` yourself.

**Logarithmic axes.** Plot loss against compute on log-log axes and a power law $y = a x^{-b}$ becomes a straight line with slope $-b$. Fit a line to the logs to estimate the exponent.

**Bases and units.** Natural logs give "nats"; base 2 gives "bits". $1 \text{ nat} \approx 1.44 \text{ bits}$. Libraries use $\ln$ by default, so loss values are in nats.

**Failure modes.** `log(0)` is minus infinity: add a small epsilon, or work with logits directly. Exponents can overflow without the shift. Mixed precision makes both worse, so keep the accumulation in 32 bits.

?? Why subtract the largest score before computing softmax?
- To make the answer more likely.
- *It changes nothing in the result, but prevents $e^{z}$ from overflowing.
- To remove negative numbers.
- To make the scores add up to one.
>> The shift cancels in the ratio, and keeps every exponent at or below zero.

## 5
**Straight lines on log axes.** Kaplan and colleagues (2020) found that language-model loss falls as a power law in model size, data and compute over many orders of magnitude, with an exponent around 0.076 for parameters. Hoffmann and colleagues (2022, "Chinchilla") re-fitted the trade-off and concluded that models of the time were too big for the data they saw, suggesting that parameters and training tokens should grow together, roughly 20 tokens per parameter. Labs use such fits to plan runs costing millions before they start ([[scaling]], [[compute-optimal]]).

**Do the lines hold?** Hestness and colleagues (2017) saw the same power-law behaviour across tasks. Caballero and colleagues (2023) proposed "broken" power laws to describe curves that bend. Whether the straight line continues, and what the next bend looks like, is a central uncertainty.

**Another view of "emergence".** Schaeffer and colleagues (2023) argued that some abrupt jumps in ability come from using metrics that are non-linear in the underlying smooth quantity, such as exact-match accuracy, which hides gradual progress.

**Numbers.** Low-precision formats trade range for resolution, and exponentials are where range runs out first. Work on better formats and on stable ways to compute attention is still active (see [[floating-point]]).

Open: why power laws appear so cleanly, where they stop, and which quantity to put on the axis to forecast abilities we care about.

?? What do scaling laws look like on log-log axes?
- Random scatter.
- *Roughly straight lines.
- Perfect circles.
- Sudden jumps.
>> A power law becomes linear after taking logs of both sides, so its exponent is the slope.

@@ probability
say: Probability is a number from 0 to 1 that says how strongly to expect something, and it is how machines deal with not knowing.
mixup: A probability of 70% does not mean the event is "mostly going to happen this time". It means that, over many cases like this one, it happens about 70 times in 100. One outcome cannot prove a probability right or wrong.
real: In 1654 Blaise Pascal and Pierre de Fermat exchanged letters about a gambling puzzle brought to them by the Chevalier de Méré: how to share the stake fairly when a game is stopped early. Their solutions, found by listing the ways the game could have continued, are usually counted as the start of probability theory.

## 1
Before you walk to school, you glance at the sky. Dark clouds: you take an umbrella. Clear sky: you leave it. You are not sure, but you still make a sensible choice.

**Probability** is a way of putting a number on that "not sure". 0 means it cannot happen. 1 means it surely will. Half way, 0.5, is a fair coin flip. A forecast of "70% chance of rain" means: on days that look like this one, it rains about seven times in ten.

The number helps you decide. A small chance of rain might not be worth the bother of an umbrella; a big chance is. Machines face the same problem all the time. They never know the next word, the next click or whether a photo shows a cat. So they work with chances, not certainties, and pick the best bet.

?? What does "70% chance of rain" mean?
- It will rain for 70% of the day.
- *On days like this, it rains about 7 times in 10.
- 70% of the town gets rain.
- The forecaster is 70% sure of their own name.
>> A probability describes how often something happens across many similar cases.

## 2
**Probability** is a number between 0 and 1 attached to an event, measuring how strongly to expect it. Three rules cover almost everything.

- All possible outcomes together have probability 1.
- The chance that an event does not happen is $1 - p$.
- For events that cannot both happen, chances add. For independent events (one does not affect the other), chances for "both" multiply ([[independence]]).

There are two common readings. The **frequency** view: the fraction of times it happens in the long run. The **belief** view: how confident a reasonable person should be given what they know. Both obey the same rules, and AI uses both.

**Where you meet it.** Every chatbot reply is chosen from probabilities over the next word ([[next-token]]). A spam filter, a medical-image classifier and a weather model all report chances. Good ones are **calibrated**: when they say 80%, they are right about 80% of the time ([[calibration]]).

**What it is not.** It is not a promise about one case, and it is not the same as how "important" something is.

**How to think about it.** Probability measures uncertainty; [[information]] is what shrinks it. Spread the chances over all options and you get a [[distribution]]. Learn something new and you update to a [[conditional]] probability. Measure how unexpected an outcome was and you get [[surprise]], which is how language models are scored. Rules for combining evidence are in [[bayes]].

?? A fair die is rolled. What is the chance of a 1 or a 2?
- 1/6
- *2/6, which is 1/3
- 1/36
- 1/2
>> The outcomes cannot both happen, so their chances add: 1/6 + 1/6.

## 3
**Counting equally likely outcomes.** Roll two dice. There are $6 \times 6 = 36$ equally likely pairs. Sum 7 happens for (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 pairs, so $P = 6/36 = 1/6$. Sum 2 happens only for (1,1): $1/36$.

**Add or multiply?**

- "A 1 or a 2 on one die": cannot both happen, so add: $1/6 + 1/6 = 1/3$.
- "A 1 on the first die and a 2 on the second": independent, so multiply: $1/6 \times 1/6 = 1/36$.

**The trick of the complement.** What is the chance of at least one six in four rolls of one die? Counting that directly is messy. Instead find the chance of no sixes and subtract:

$$P(\text{no six in 4}) = (5/6)^4 = 625/1296 \approx 0.482, \qquad P(\text{at least one}) \approx 0.518.$$

The Chevalier de Méré found this bet slightly favourable. He thought a similar bet, at least one double six in 24 throws of two dice, should be just as good. It is not:

$$1 - (35/36)^{24} \approx 1 - 0.509 = 0.491.$$

It is slightly worse than even, a puzzle Méré is said to have put to Pascal.

**Checking a forecaster.** Over 100 days they say "70%". It rains on 68 of those. That is consistent with calibration. If it rained on only 40, they are overconfident.

?? What is the chance of at least one six in 4 rolls of a die?
- $4/6$
- $1/6$
- *About 0.52, found as $1 - (5/6)^4$
- Exactly 0.5
>> Subtract the chance of no six at all, $(5/6)^4 \approx 0.48$, from 1.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)

# Estimate P(at least one six in 4 rolls) by simulation
rolls = rng.integers(1, 7, size=(1_000_000, 4))
print((rolls == 6).any(axis=1).mean())        # about 0.518
```

**Simulation as a check.** When the algebra is hard, simulate. The estimate has error about $\sqrt{p(1-p)/n}$, so a million trials gives roughly three decimal places ([[monte-carlo]]).

**Probabilities in models.** A classifier ends with a [[softmax]] (or a [[sigmoid]] for yes/no) that turns scores into probabilities. Training minimises the log of the probability given to the right answer ([[cross-entropy]], [[mle]]).

**Practical points.**

- Work with log-probabilities in code, because products of many probabilities underflow ([[exp-log]]).
- Expect to *check* calibration: draw a reliability diagram by grouping predictions into bins, then compare mean predicted chance with observed frequency. The expected calibration error is the weighted gap.
- Modern neural networks, especially after fine-tuning, are often overconfident; a simple fix is **temperature scaling**, learning a single number that divides the scores on a held-out set.
- A probability from a model is only as good as the data it saw: if the world shifts ([[drift]]), the numbers silently stop meaning what they used to.

**Failure mode.** Reading a model's softmax output as "the chance it is right" without checking calibration.

?? Why do programmers add log-probabilities instead of multiplying probabilities?
- Logs make probabilities bigger.
- *A long product of small numbers underflows to zero, while a sum of logs stays well-behaved.
- Because probabilities cannot be multiplied.
- Because logs are always positive.
>> Multiplying hundreds of small chances falls below what a computer can store.

## 5
**What counts as probability?** Cox (1946) showed that if degrees of belief are to follow a few sensible rules, they must obey the laws of probability. That result is a common justification for using probability to represent uncertainty in AI. Whether it covers everything we call uncertainty (vagueness, ignorance of the model itself) is debated.

**Overconfidence.** Guo and colleagues (2017) found that modern deep networks are noticeably worse calibrated than older, smaller ones, and that temperature scaling repairs much of it.

**Do language models know what they know?** Kadavath and colleagues (2022) reported that large models, shown a question and their own answer, can predict fairly well whether the answer is right, and that this ability improves with size. Fine-tuning for chat can disturb calibration, and verbal statements such as "I'm 90% sure" do not always match the model's internal numbers.

**Beyond a single number.** Predictions can be turned into guaranteed coverage with conformal prediction, which wraps any model so that, under mild assumptions, the true answer falls inside the output set a stated fraction of the time ([[uncertainty]]).

Open: how to give AI systems honest probabilities for open-ended text, how to keep them calibrated when the world shifts, and how to tell the user without false precision.

?? What did Guo and colleagues (2017) find?
- Neural networks are perfectly calibrated.
- *Modern deep networks tend to be overconfident, and a single temperature setting often fixes much of it.
- Probabilities cannot be measured.
- Smaller networks are always worse.
>> Their confidence exceeded their accuracy, and rescaling the scores on held-out data brought them back in line.

@@ distribution
say: A distribution spreads probability across all the possible outcomes so that the chances add up to exactly 1.
mixup: A distribution is not a single prediction. A model that says "the next word is 'cat'" has given you a guess; the distribution is the whole table of chances behind it, including all the words it did not pick.
real: In the 1870s and 80s Francis Galton designed the quincunx, a board with rows of pegs. Balls dropped from the top bounce left or right at each peg and land in slots at the bottom. Galton described it in his book "Natural Inheritance" (1889). However many times you repeat it, the slots fill into the same bell shape, a distribution that is visible to the eye.

## 1
Imagine a bag of 10 sweets: 5 red, 3 green, 2 blue. You pick one without looking. How likely is each colour? Red 5 in 10, green 3 in 10, blue 2 in 10.

That list of chances, one for every colour, is a **distribution**. It spreads the whole "1" of certainty across the possibilities. Nothing is left over: 0.5 + 0.3 + 0.2 = 1.

You can draw it as bars. Tall bars are likely, short bars are unlikely. A flat row of equal bars means you have no idea; one very tall bar means you are nearly sure.

A chatbot does this for every word it writes. It does not just say "the next word is 'sat'". It has bars for tens of thousands of words, and picks from them.

?? A bag has 5 red, 3 green and 2 blue sweets. What do the three chances add up to?
- 10
- *1
- 0.5
- It depends on the colours.
>> A distribution accounts for every possible outcome, so its chances always total 1.

## 2
A **distribution** says how likely each outcome of a [[random-variables|random variable]] is. For a finite list of outcomes, it is a table of non-negative numbers that sum to 1. This is called a **probability mass function**. For quantities on a smooth scale, such as height, it becomes a curve whose area is 1 ([[densities]]).

Useful pictures:

- **Uniform**: all outcomes equally likely.
- **Peaked**: a few outcomes dominate.
- **Bell-shaped**: values cluster around a middle ([[gaussian]]).
- **Heavy-tailed**: rare extreme values are more common than a bell curve suggests.

**Where you meet it.** At every step, a language model produces a distribution over its whole vocabulary ([[next-token]]), made by [[softmax]]. A classifier produces one over categories. Generative models learn the distribution of images or text and sample from it ([[generative]]).

**What it is not.** A distribution is not data. Data is a sample from it. And the distribution you train on is not guaranteed to be the one you meet later: when they differ, models can fail quietly ([[drift]]).

**How to think about it.** A distribution is the complete answer to "what might happen, and how strongly should I expect each?". Two numbers often summarise it ([[average]]: where it sits and how wide it is). Treat the model's job as learning the right distribution, and measure how close two distributions are with [[kl-divergence]] or [[cross-entropy]]. A catalogue of the common ones lives in [[dist-zoo]].

?? How is data related to a distribution?
- Data is the distribution.
- *Data is a sample drawn from it.
- Data is the average of it.
- They are unrelated.
>> The distribution is the underlying chances; each observation is one draw.

## 3
**Building one by counting.** Roll two dice many times and write down the sum. The exact distribution comes from counting the 36 equally likely pairs.

| Sum | Pairs | Probability |
|---|---|---|
| 2 | 1 | 1/36 ≈ 0.028 |
| 3 | 2 | 2/36 ≈ 0.056 |
| 4 | 3 | 3/36 ≈ 0.083 |
| 5 | 4 | 4/36 ≈ 0.111 |
| 6 | 5 | 5/36 ≈ 0.139 |
| 7 | 6 | 6/36 ≈ 0.167 |
| 8 | 5 | 5/36 ≈ 0.139 |
| 9 | 4 | 4/36 ≈ 0.111 |
| 10 | 3 | 3/36 ≈ 0.083 |
| 11 | 2 | 2/36 ≈ 0.056 |
| 12 | 1 | 1/36 ≈ 0.028 |

The counts add up to $1+2+3+4+5+6+5+4+3+2+1 = 36$, so the chances sum to 1. The shape is a tent peaking at 7. Many small independent pieces added together tend towards a bell.

**Using it.** The chance of a sum of 10 or more: $3/36 + 2/36 + 1/36 = 6/36 \approx 0.167$.

**A mini language model.** Suppose after "I like" the model's distribution is: tea 0.4, maths 0.3, cats 0.2, rain 0.1. Sampling picks "tea" four times in ten. If you pick the highest every time (greedy), you always get "tea". The **entropy** of the distribution, $-\sum p \log p$, measures how spread out it is: a flat distribution has high entropy, a spike has none.

?? What is the chance of rolling a sum of 10 or more with two dice?
- 3/36
- *6/36
- 12/36
- 10/36
>> 3/36 + 2/36 + 1/36 for sums 10, 11 and 12.

## 4
```python
import torch
from torch.distributions import Categorical

logits = torch.tensor([2.0, 1.5, 0.3, -1.0])     # scores for 4 tokens
dist = Categorical(logits=logits)
print(dist.probs)                  # sums to 1
print(dist.entropy())              # spread, in nats
print(dist.sample((5,)))           # five draws
print(dist.log_prob(torch.tensor(0)))   # log chance of token 0
```

**Scale.** For a vocabulary of 128,000 tokens, one distribution is 128,000 floats, about 512 KB in 32-bit. Producing it at every step is a large share of the cost for small models.

**Shaping the distribution before sampling.**

| Tool | What it does |
|---|---|
| Temperature | Divides scores; below 1 sharpens, above 1 flattens |
| Top-k | Keeps only the $k$ likeliest tokens |
| Top-p (nucleus) | Keeps the smallest set whose chances reach $p$ ([[top-p]]) |
| Repetition penalty | Lowers chances of recent tokens |

**Distribution shift.** A model trained on one distribution and deployed on another can break. Common types: the inputs change (covariate shift), the label frequencies change (prior shift), or the relationship itself changes (concept shift). Detect them by comparing feature histograms or by monitoring confidence ([[drift]], [[monitoring]]).

**Failure modes.** Probabilities that do not sum to 1 because of a bug; zeros that make a log blow up; and treating a flat distribution (the model does not know) as if it were confident.

?? What does a high entropy mean for a model's output distribution?
- The model is certain.
- *The chances are spread widely, so the model is uncertain about what comes next.
- The vocabulary is small.
- The model has overfitted.
>> Entropy is largest when all outcomes are equally likely.

## 5
**When the world changes.** Quiñonero-Candela and colleagues (2009) collected the early theory of dataset shift. Ovadia and colleagues (2019) tested how well different methods report uncertainty when test data moves away from training data, and found that accuracy and calibration both degrade, with no method reliably safe.

**Learning from your own output.** Shumailov and colleagues (2024, Nature) showed that models trained repeatedly on text produced by earlier models lose the tails of the distribution first: rare words and rare ideas vanish, and later generations become narrower. They called this model collapse. How much it matters depends on how much real data is mixed in, which is still being studied.

**Learning whole distributions.** Generative models such as diffusion models (Ho, Jain and Abbeel, 2020) learn to produce samples from a data distribution that cannot be written down, by learning to reverse a gradual noising process ([[diffusion]]).

**Long tails.** Much of language and the world follows heavy-tailed distributions: a few things are very common and many are rare. Models handle the head well and the tail poorly, which links to fairness and to memorisation.

Open: how to know when a deployed model's inputs have left the region it understands, how to keep rare cases alive in training data, and how to represent distributions over whole documents, not just next tokens.

?? What did Shumailov and colleagues (2024) report?
- Models trained on their own outputs get better forever.
- *Models trained repeatedly on model-generated data lose the rare parts of the distribution.
- Real data is never needed.
- Models cannot sample at all.
>> The tails of the distribution disappear first, then everything narrows.

@@ average
say: The average says where data sits and the spread says how far it wanders; together they summarise a whole distribution in two numbers.
mixup: An average alone can mislead. Two classes can both average 70% with one class where everyone scored 70 and another where half scored 100 and half scored 40. Always ask for the spread, and ask whether the mean or the median is the better summary.
real: In 1906 Francis Galton visited a livestock fair in Plymouth where about 800 people paid for tickets to guess the weight of an ox after it was slaughtered and dressed. He collected the tickets and reported in Nature in 1907 that the middle guess, the median, was 1,207 pounds, while the real weight was 1,198 pounds: within about 1 per cent. It is a famous early picture of how a crowd's middle guess can be close even when individual guesses are noisy.

## 1
Five friends compare how many sweets they got at a party: 2, 3, 3, 4 and 18. One friend was given a whole bag.

If you share it all out evenly, each gets 6. That is the **average**. But is 6 a good description? Four of the five got 4 or fewer. The "typical" friend got 3, the middle value if you line them up.

And how different are they from each other? Four friends are close together, one is far away. That "how far things wander" is the **spread**.

So two ideas, not one. The average (or middle) tells you where the group sits. The spread tells you whether to trust that. A class where everyone scored 70 and a class where half scored 100 and half scored 40 have the same average and very different stories.

?? Five friends got 2, 3, 3, 4 and 18 sweets. Why is the average (6) a poor description of a typical friend?
- It is too small.
- *One large value pulls the average up, though most got 4 or fewer.
- Averages cannot be fractions.
- The numbers are all different.
>> A single outlier drags the mean away from where most of the data sits.

## 2
**Average** has several meanings.

- **Mean**: add them up and divide by how many. Uses every value, so outliers pull it.
- **Median**: the middle value when sorted. Barely moved by outliers.
- **Mode**: the most common value.

**Spread** says how far data wanders.

- **Variance**: the average of the squared distances from the mean.
- **Standard deviation**: the square root of the variance, in the same units as the data.
- **Range** and **interquartile range**: crude but outlier-resistant.

Together, an average and a spread summarise a [[distribution]] when it is roughly bell-shaped. For other shapes they lose information, so look at a histogram first.

**Where you meet it.** Every benchmark number is an average over test questions. Learning curves are averages over batches. Standardising inputs to have mean 0 and spread 1 is routine ([[normalisation]]). Reporting a score without its spread hides how much it would change on a re-run.

**What it is not.** The mean is not always a value that exists (the average family has 2.4 children), and a small spread does not mean the average is right, only that the data agrees with itself.

**How to think about it.** Mean and spread are the first two numbers to ask for. They link to [[sampling-stats]] (how far a sample's average can be trusted), [[gaussian]] (fully described by these two numbers) and [[bias-variance]] (errors split into average miss and scatter).

?? Which summary is least affected by one extreme outlier?
- The mean.
- *The median.
- The variance.
- The total.
>> The median depends on order, not size, so a huge value moves it very little.

## 3
Data: 2, 3, 3, 4, 18.

**Mean**: $(2+3+3+4+18)/5 = 30/5 = 6$. **Median**: sorted, the middle one is 3. **Mode**: 3.

**Variance.** Distance of each value from the mean, squared:

| Value | Minus mean | Squared |
|---|---|---|
| 2 | -4 | 16 |
| 3 | -3 | 9 |
| 3 | -3 | 9 |
| 4 | -2 | 4 |
| 18 | 12 | 144 |
| | | 182 |

Dividing by $n = 5$ gives a variance of 36.4 and a standard deviation of about 6.0. When these five are a *sample* from a larger group, divide by $n-1 = 4$ instead: $182/4 = 45.5$, standard deviation about 6.7. Dividing by $n-1$ corrects for the fact that the sample's own mean is closer to the sample than the true mean is.

**Using spread to judge a score.** A model gets 80 of 100 test questions right. The standard error of that accuracy is about $\sqrt{0.8 \times 0.2 / 100} = 0.04$, and a rough 95% range is $80\% \pm 7.8$ points. A second model scoring 82% is **not** shown to be better: the ranges overlap heavily. To halve the error bar you need four times as many questions.

?? A model scores 80% on 100 questions and another scores 82% on the same test. What can you conclude?
- The second is definitely better.
- *With a standard error of about 4 points, the 2-point gap is well within the noise.
- The first is definitely better.
- Test sets do not have a spread.
>> Differences smaller than the error bar cannot be told from chance.

## 4
```python
import numpy as np
scores = np.array([2, 3, 3, 4, 18], dtype=float)
print(scores.mean(), np.median(scores))
print(scores.std(ddof=1))          # ddof=1: sample standard deviation

# Bootstrap a 95% interval for a benchmark accuracy
correct = np.random.default_rng(0).random(500) < 0.7     # 500 questions, ~70%
boot = [np.random.choice(correct, 500).mean() for _ in range(5000)]
print(np.percentile(boot, [2.5, 97.5]))
```

**Standardisation.** To put features on a common scale, subtract the mean and divide by the standard deviation: $z = (x - \mu)/\sigma$. Layer normalisation does this to the numbers inside a network at every layer ([[normalisation]], [[feature-scaling]]).

**Running statistics.** Computing the variance naively as $E[x^2] - E[x]^2$ loses accuracy for large values. Use Welford's online algorithm, or compute in a higher precision.

**Choosing the summary.**

| Data | Better summary |
|---|---|
| Roughly bell-shaped | Mean and standard deviation |
| Skewed (latency, income) | Median and percentiles such as p95 or p99 |
| Counts of rare events | Rates with an interval |

**Habits that help.** Report the mean *and* an interval over several random seeds; plot the whole distribution of per-question scores; for latency, track percentiles, because the mean hides the slow tail users actually feel ([[latency]]).

**Failure modes.** Averaging averages of different-sized groups; comparing means when distributions are not alike; and quoting a gain smaller than run-to-run noise.

?? Why do engineers track the 99th percentile latency rather than only the mean?
- Percentiles are cheaper to compute.
- *The mean hides the slow tail that some users experience.
- The mean is always wrong.
- Percentiles are always larger than the mean.
>> A few very slow requests barely move the mean but ruin the experience for those users.

## 5
**Noise in benchmarks.** Henderson and colleagues (2018) showed that results in deep reinforcement learning can change a lot with random seeds and small implementation details, so single runs mislead. Agarwal and colleagues (2021) proposed reporting interval estimates and outlier-resistant aggregate scores, such as the interquartile mean, when comparing across many tasks and few runs. Bouthillier and colleagues (2021) listed the sources of variance in machine-learning benchmarks, from data splits to initialisation, and argued comparisons should account for them.

**Error bars for language-model evaluations.** Miller (2024) argued that evaluations of language models should report standard errors and use paired comparisons, since two models are tested on the same questions, which shrinks the noise in their difference. Many leaderboards still publish a single number.

**Averages hide groups.** A model with a good overall score can be poor for a subgroup. Reporting results per subgroup, not only on average, is part of fairness practice ([[fairness]]).

**Averaging models.** Averaging the weights of models fine-tuned from the same start can improve accuracy (the "model soups" of Wortsman and colleagues, 2022), a bridge between statistics and model building ([[model-merging]]).

Open: how many runs and questions are enough, how to report spread for expensive models trained once, and how to compare systems when the test set may have leaked into training.

?? What does a paired comparison of two models on the same questions help with?
- It makes the models more accurate.
- *Questions that are hard for both cancel out, so the noise in the difference shrinks.
- It removes the need for a test set.
- It makes scores larger.
>> Differences are measured question by question, so shared difficulty drops out.

@@ conditional
say: Conditional probability is how likely something is once you know something else, and it is how evidence changes belief.
mixup: The chance of A given B is not the chance of B given A. "Most people who are tall play basketball" does not follow from "most basketball players are tall". Swapping them is the most common mistake in all of probability.
real: In 1999 Sally Clark, a solicitor in England, was convicted of murdering her two baby sons, who had each died suddenly in infancy. A paediatrician told the jury the chance of two such cot deaths in one family was about 1 in 73 million, found by squaring 1 in 8,543 as if the deaths were independent. The Royal Statistical Society objected publicly in 2001, because families share genes and surroundings, and because the number answered the wrong question. Her conviction was overturned on a second appeal in 2003.

## 1
Your friend says, "I'm thinking of an animal." The chance it is a cat: small, there are millions of kinds. Then they add, "It has stripes and lives in the jungle." Now the chance it is a tiger is very high.

You did not change the animals. You changed what you know. **Conditional probability** is the chance of something *given* what you know.

You do this all day. "Will the match be on?" changes when you see rain. "Is this email spam?" changes when it contains "you have won a prize". Each clue narrows the list of possibilities.

The key warning: "if it is a tiger, it has stripes" is almost sure. "If it has stripes, it is a tiger" is not (zebras, bees, a cat in a stripy jumper). The two statements sound alike and are very different.

?? Which is much more likely to be true?
- Given something has stripes, it is a tiger.
- *Given something is a tiger, it has stripes.
- Both are equally likely.
- Neither can be true.
>> Almost all tigers have stripes, but many striped things are not tigers.

## 2
The **conditional probability** of $A$ given $B$ is the chance of $A$ among the cases where $B$ is true:

$$P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)}.$$

Rearranged, it gives the **product rule**: $P(A \text{ and } B) = P(B)\,P(A \mid B)$. Chain it and any sequence's probability splits into a product of "next item given everything before":

$$P(w_1, w_2, \dots, w_n) = \prod_i P(w_i \mid w_1,\dots,w_{i-1}).$$

That is exactly how a language model scores text ([[next-token]]).

**Independence** is the special case where knowing $B$ changes nothing: $P(A \mid B) = P(A)$ ([[independence]]).

**Where you meet it.** Spam filters, medical tests, search ranking, fraud alerts and every chatbot. Whenever you update on new information, you are conditioning.

**What it is not.** Not a causal claim: "given umbrellas, rain is likely" does not mean umbrellas cause rain ([[causality]]). And $P(A \mid B) \neq P(B \mid A)$ in general.

**How to think about it.** Conditioning is *shrinking the world*: throw away every case where $B$ is false, then ask how common $A$ is in what remains. It builds on [[probability]] and leads to [[bayes|Bayes' theorem]], which turns $P(B \mid A)$ into $P(A \mid B)$, and to [[markov|Markov chains]] and [[n-grams]], which model each item given only a few before it. Metrics such as precision are conditional probabilities too ([[metrics]]).

?? What does $P(A \mid B)$ mean?
- The chance of $A$ and $B$ being the same.
- *The chance of $A$ among the cases where $B$ is true.
- The chance of $B$ given $A$.
- The chance of neither.
>> The vertical bar reads "given": we restrict attention to the situations where $B$ holds.

## 3
**A medical test, done with counts.** A disease affects 1% of people. A test catches 90% of people who have it, and wrongly flags 9% of people who do not. You test positive. What is the chance you have the disease?

Imagine 1,000 people.

- 10 have the disease. The test flags $0.9 \times 10 = 9$ of them.
- 990 do not. The test wrongly flags $0.09 \times 990 = 89.1$ of them.
- Total flagged: $9 + 89.1 = 98.1$.

$$P(\text{disease} \mid \text{positive}) = \frac{9}{98.1} \approx 0.092.$$

About 9%, not 90%. The test is good at "if sick, then positive" and the question asked is the reverse. Because the disease is rare, false alarms from the many healthy people swamp the true positives.

**A mini language model.** Suppose the chance of "the" at the start is 0.05, of "cat" after "the" is 0.01, and of "sat" after "the cat" is 0.1. Then:

$$P(\text{the cat sat}) = 0.05 \times 0.01 \times 0.1 = 0.00005.$$

Each factor conditions on everything before it.

**Using Sally Clark's case.** If one cot death has chance 1 in 8,543, squaring to 1 in 73 million assumes independence. Cot deaths in one family are *not* independent, so multiplying overstated the rarity. Even a correct number would answer "how rare is this evidence if she is innocent?", not "how likely is she innocent given the evidence?", which is the prosecutor's fallacy.

?? In the medical test example, why is the chance of disease after a positive only about 9%?
- The test is only 9% accurate.
- *The disease is rare, so false positives from the many healthy people outnumber the true positives.
- The 90% was wrong.
- Positive tests never mean anything.
>> Of about 98 positives per 1,000 people, only 9 are truly sick.

## 4
```python
# Estimate P(A | B) from data: filter to cases where B is true
import pandas as pd
df = pd.DataFrame({"has_link": [1,1,0,1,0,0,1,0], "spam": [1,1,0,1,0,1,0,0]})
p_spam_given_link = df[df.has_link == 1].spam.mean()      # 3/4 = 0.75
p_link_given_spam = df[df.spam == 1].has_link.mean()      # 3/4 = 0.75, a coincidence
```

**In language models.** A causal language model outputs $P(x_t \mid x_{<t})$ at each position, and the training loss is the average negative log of those ([[cross-entropy]]). A prompt is the conditioning: everything you put in the context changes the distribution of what follows ([[in-context]], [[context]]). "Prompt engineering" is choosing what to condition on.

**Naive Bayes** treats features as independent given the class, so $P(\text{class} \mid \text{words}) \propto P(\text{class})\prod_i P(\text{word}_i \mid \text{class})$. It is a simple, fast baseline for text ([[naive-bayes]]).

**Practical points.**

- Estimating $P(A \mid B)$ from data needs enough cases with $B$; for rare conditions, counts are tiny and noisy. Smooth them.
- Report **precision** (chance that an alert is real, given it fired) and **recall** (chance it fires, given real); they are different conditional probabilities ([[precision-recall]]).
- Base rates matter: a fraud detector that is 99% accurate is still mostly wrong on alerts if fraud is 1 in 10,000.

**Failure modes.** Confusing $P(A \mid B)$ with $P(B \mid A)$; assuming independence that is not there; conditioning on a variable that is itself a result of what you study (selection effects, [[selection-bias]]).

?? Why can a fraud detector with 99% accuracy still produce mostly false alarms?
- Accuracy numbers are always inflated.
- *If fraud is very rare, the few percent of errors on the huge number of honest cases outnumber the real catches.
- Detectors cannot see fraud.
- Probability does not apply to money.
>> The base rate decides what a positive result means.

## 5
**People are bad at this.** Gigerenzer and Hoffrage (1995) showed that people reason about conditional chances far better when problems are written as natural frequencies ("9 of 98 positives") than as percentages. That finding shapes how risk is communicated, including by AI systems that must explain numbers to non-experts.

**Directional limits in language models.** Berglund and colleagues (2023) found that models trained on sentences of the form "A is B" often fail to answer the reversed question "B is A", which they named the reversal curse. It is a vivid case of $P(A \mid B)$ and $P(B \mid A)$ not being learned together.

**Beyond left to right.** Bengio and colleagues (2003) built the first neural next-word model, and almost all large models today still factor text left to right. Alternatives condition on both sides, as masked models do ([[masked-lm]]), or generate in any order. The best choice may differ by task.

**Structure.** Pearl (1988) showed how to represent a web of conditional dependencies as a graph so that reasoning stays tractable ([[bayes-nets]]). Making such reasoning scale to messy real data, and to language models' own internal beliefs, remains open.

Open: how to make models condition reliably on long, rich context, how to keep their conditional beliefs consistent with one another, and how to teach them base rates.

?? What did Berglund and colleagues (2023) find?
- Models always learn both directions of a fact.
- *Models trained on "A is B" often fail to answer "B is A".
- Models cannot learn facts.
- Reversal makes models faster.
>> The learned conditional chance in one direction did not carry over to the reverse.

@@ surprise
say: Surprise measures how unexpected an outcome was, as minus the log of its probability, and scoring a model by its surprise at real text is how language models are trained.
mixup: Surprise is not the same as "rare" or "bad". It depends on what you expected. The same word can be unsurprising to one model and shocking to another, and a very surprising event can be perfectly harmless.
real: In 1948 Claude Shannon, working at Bell Labs, published "A Mathematical Theory of Communication". It defined the information in an outcome as minus the logarithm of its probability, measured in bits, and the average of that over all outcomes as entropy. It showed that this average sets the best possible compression for a source. The same quantity is what a language model's training loss measures.

## 1
Someone tells you "the sun rose this morning". You shrug. Someone tells you "it snowed in the desert yesterday". You sit up. The second sentence told you more, because you did not expect it.

**Surprise** puts a number on that. An outcome you were sure of carries no surprise. One you thought very unlikely carries a lot.

A guessing game shows it. I think of a number from 1 to 8, and you ask yes/no questions. Three questions always find it, because each one halves the options: 8, 4, 2, 1. Finding the answer therefore "cost" three yes/no answers, three **bits** of surprise. If I had picked from only 2 numbers, one question would do: one bit.

The rarer the outcome, the more yes/no questions it takes to pin down, and the bigger the surprise.

?? I think of a number from 1 to 8. How many yes/no questions guarantee you find it, by halving each time?
- 8
- 1
- *3
- 4
>> 8 → 4 → 2 → 1: three halvings, so three bits.

## 2
The **surprise** of an outcome with probability $p$ is

$$s = \log_2 \frac{1}{p} = -\log_2 p \quad \text{(in bits)}.$$

Probability 1 gives 0 bits. Probability 1/2 gives 1 bit. Probability 1/8 gives 3 bits. The smaller the chance, the bigger the surprise, but only logarithmically: a 1-in-a-million event has about 20 bits, not a million.

**Why a logarithm?** Because independent surprises should add. If A has chance 1/2 and B has chance 1/8, both together have chance 1/16, and the surprises are $1 + 3 = 4$ bits, which matches $\log_2 16 = 4$. Turning products into sums is what a log does ([[exp-log]]).

**Average surprise** over all outcomes is the **entropy** of a [[distribution]]: how unpredictable the source is. A fair coin has 1 bit; a coin that lands heads 99% of the time has about 0.08 bits.

**Where you meet it.** A language model's training loss is the average surprise of the real next token, measured in nats (natural logs) or bits ([[cross-entropy]]). Its exponential is [[perplexity]]. Compression, [[information-gain|information gain]] in decision trees, and [[kl-divergence]] are all built from it.

**What it is not.** Surprise does not measure importance or meaning, only improbability under your model.

**How to think about it.** Surprise is the price you pay for being wrong about the odds. A model that puts high chance on what actually happens is rarely surprised, which is the same as being good at predicting. It rests on [[probability]], and its log comes from [[exp-log]]. It is the working form of [[information]] and underlies [[pretraining]] and [[tokeniser|tokenisers]].

?? An event has probability 1/16. How many bits of surprise?
- 1
- 16
- *4
- 8
>> $\log_2 16 = 4$.

## 3
**Surprise table** ($s = -\log_2 p$):

| Probability | Surprise (bits) |
|---|---|
| 1 | 0 |
| 1/2 | 1 |
| 1/4 | 2 |
| 1/8 | 3 |
| 1/10 | 3.32 |
| 1/1,024 | 10 |
| 0.9 | 0.15 |

**Entropy of a coin.** Fair: $0.5 \times 1 + 0.5 \times 1 = 1$ bit. Biased 90/10: heads costs 0.152 bits, tails 3.322, so the average is $0.9 \times 0.152 + 0.1 \times 3.322 = 0.137 + 0.332 \approx 0.47$ bits. A predictable coin is cheaper to describe.

**A model's surprise.** After "The cat sat on the", a model gave "sofa" probability 0.24. Surprise: $\log_2(1/0.24) \approx 2.06$ bits, or $-\ln 0.24 \approx 1.43$ nats. If the real word had been "moon" at probability 0.01, the surprise would be 6.6 bits: much bigger.

**A passage.** Three tokens with chances 0.5, 0.25, 0.125 have surprises 1, 2, 3, total 6 bits, average 2 bits per token. The probability of the whole is $0.5 \times 0.25 \times 0.125 = 1/64$, and $\log_2 64 = 6$: the sum of surprises equals the surprise of the whole.

**Perplexity.** If the average surprise is $H$ bits, perplexity is $2^H$. Here $2^2 = 4$: the model is as unsure as if choosing among 4 equally likely options each time.

?? Average surprise is 3 bits per token. What is the perplexity?
- 3
- 6
- *8
- 9
>> Perplexity is $2^3 = 8$: like choosing among 8 equally likely tokens.

## 4
```python
import torch, math
import torch.nn.functional as F

logits = model(ids)[:, :-1]                  # predictions for positions 1..n
targets = ids[:, 1:]
nll = F.cross_entropy(logits.flatten(0, 1), targets.flatten(), reduction="none")
bits_per_token = nll.mean().item() / math.log(2)   # nats to bits
perplexity = math.exp(nll.mean().item())
```

**Per-token surprise as a tool.** Printing the surprise of each token shows where a model is confused: typos, names, numbers, and facts it does not know stand out as tall spikes. Practitioners use this to find bad training data and to compare tokenisers fairly.

**Fair comparisons.** Models with different tokenisers cannot be compared by loss per token, since the units differ. Use **bits per byte** (or per character), which divides total surprise by the length of the raw text ([[tokeniser]]).

**Other uses.**

- **Filtering data**: drop text a small model finds absurdly surprising (garbled) or absurdly unsurprising (boilerplate) ([[data-filtering]]).
- **Detecting model output**: machine text tends to be less surprising to a similar model.
- **Spotting shaky answers**: if the model is very surprised by its own answer, it may be guessing ([[hallucination-checks]]).

**Failure modes.** A zero probability gives infinite surprise: smooth or clip. Low loss means good predictions, not true statements. Averages hide a few huge spikes, so inspect the tail.

?? Why compare language models by bits per byte rather than loss per token?
- Bytes are always longer than tokens.
- *Different tokenisers split the same text into different numbers of tokens, so per-token numbers are not comparable.
- Bits per byte is always lower.
- Tokens cannot be measured.
>> Dividing total surprise by raw text length gives a unit that does not depend on the tokeniser.

## 5
**Prediction and compression are one thing.** Shannon (1948) showed the entropy is the limit for lossless compression. A model that predicts well can drive an arithmetic coder to compress well. Delétang and colleagues (2024) tested this idea, showing that large language models compress text, images and audio better than the standard tools designed for them, if the cost of storing the model is ignored.

**Surprise as a hallucination signal.** Raw token probability is a poor guide, because one fact can be worded many ways, spreading the chance. Kuhn, Gal and Farquhar (2023) proposed **semantic entropy**: group sampled answers by meaning, then measure the spread across meanings. Farquhar and colleagues (2024, Nature) reported that this detects a class of confabulations better than simple token-level scores.

**Detecting machine text.** Mitchell and colleagues (2023) proposed DetectGPT, which looks at whether a passage sits at a sharp peak of a model's probability. It works unevenly, and detecting machine writing reliably is still unsolved ([[watermarking]]).

**Human surprise.** Psycholinguists find that how long a reader spends on a word tracks its surprise under a language model (Smith and Levy, 2013, link surprisal and reading time). That makes surprise a candidate bridge between machine and human language processing.

Open: whether surprise from a model reflects uncertainty about *facts* or only about *wording*, and how to train models that know when they are surprised.

?? What does semantic entropy measure?
- The number of tokens in an answer.
- *The spread of probability across different meanings, not different wordings.
- The size of the vocabulary.
- The length of the prompt.
>> Answers are grouped by meaning first, so rewordings of one fact do not look like uncertainty.

@@ softmax
say: Softmax turns any list of scores into probabilities that add up to 1, keeping the biggest score the likeliest.
mixup: Softmax does not just "scale scores to sum to 1". It exponentiates first, so differences between scores matter, not their sizes: adding 10 to every score changes nothing, but widening the gaps sharpens the result. It also never gives exactly zero or exactly one.
real: The formula is much older than neural networks: in physics, the Boltzmann distribution of the 1860s and 70s gives the chance that a system is in a state of energy $E$ in proportion to $e^{-E/kT}$, with $T$ the temperature. That is why the "temperature" setting on a chatbot has its name. John Bridle introduced the name "softmax" for neural-network outputs around 1990.

## 1
Four runners finish a race. A judge gives each a score for how likely they are to win next time, but the scores are messy: 5, 3, 2 and -1. You need chances that are positive, add up to 100% and make the top scorer the favourite.

First, make every score positive without losing the order. Next, share out 100% in proportion.

**Softmax** is a recipe for exactly that. It makes big scores much bigger in proportion (so the leader really stands out), keeps small ones small but never zero, and rescales so the total is 1.

It is the last step of most classifiers and the heart of every chatbot's word choice: from a pile of raw scores, one for each possible word, to a table of chances you can pick from.

?? What must softmax guarantee about its outputs?
- They are all equal.
- *They are all positive and add up to 1.
- They are all whole numbers.
- They are in alphabetical order.
>> Positive numbers summing to 1 are exactly what a probability distribution is.

## 2
**Softmax** converts a vector of scores $z_1, \dots, z_K$ (called **logits**) into a [[distribution]]:

$$p_i = \frac{e^{z_i}}{\sum_{j} e^{z_j}}.$$

Why this form? Raising $e$ to a power ([[exp-log]]) makes every score positive and turns *differences* into *ratios*: if $z_1$ is 1 higher than $z_2$, then $p_1$ is $e \approx 2.7$ times as large as $p_2$.

Properties to remember:

- Outputs are strictly between 0 and 1 and sum to 1.
- Adding the same number to every score changes nothing.
- The order of the scores is kept: the biggest score gets the biggest chance.
- A **temperature** $T$ divides the scores first: $z/T$. Low $T$ sharpens, high $T$ flattens ([[sampling]]).

**Where you meet it.** At the output of every language model, classifier ([[multiclass]]) and, inside [[attention]], to turn match scores into weights ([[soft-lookup]]).

**What it is not.** Not a probability *estimate* guaranteed to be calibrated: the numbers come out of any scores, however unsure the model really is.

**How to think about it.** Softmax is a soft version of "pick the maximum". The hard version keeps one winner and sets the rest to zero; softmax keeps a gradient of preference, and so can be trained by following slopes. It needs [[exp-log]] to make scores positive and [[distribution]] to say what the result should look like. It is half of [[cross-entropy]], and for two classes it reduces to the [[sigmoid]].

?? What happens to softmax outputs if you add 10 to every score?
- The probabilities all rise.
- *Nothing: they are unchanged.
- They no longer sum to 1.
- The largest becomes 1.
>> Every $e^{z+10}$ is scaled by the same factor $e^{10}$, which cancels in the ratio.

## 3
Scores $z = (2, 1, 0)$.

**Exponentiate**: $e^2 = 7.389$, $e^1 = 2.718$, $e^0 = 1$. **Sum**: $11.107$.

**Divide**: $0.665$, $0.245$, $0.090$. They add to 1.

**With temperature 0.5** (scores become $4, 2, 0$): $e^4 = 54.60$, $e^2 = 7.389$, $e^0 = 1$, total $62.99$, giving $0.867$, $0.117$, $0.016$. The leader grows from 66% to 87%.

**With temperature 2** (scores become $1, 0.5, 0$): $2.718$, $1.649$, $1$, total $5.367$, giving $0.506$, $0.307$, $0.186$. Flatter.

| Temperature | p(first) | p(second) | p(third) |
|---|---|---|---|
| 0.5 | 0.867 | 0.117 | 0.016 |
| 1 | 0.665 | 0.245 | 0.090 |
| 2 | 0.506 | 0.307 | 0.186 |

**Shift check.** Scores $(12, 11, 10)$ give $e^{12} : e^{11} : e^{10}$, the same ratios as before, so the same answer $0.665, 0.245, 0.090$.

**Why training likes it.** If the right answer is class 1 and the model gave $p = (0.665, 0.245, 0.090)$, the slope of the cross-entropy loss with respect to each score is just $p_i - y_i$: $(-0.335, 0.245, 0.090)$. The first score is pushed up, the others down, in proportion to how wrong each was.

?? With scores $(2, 1, 0)$, what is the softmax probability of the first?
- 0.5
- 0.333
- *About 0.665
- 0.9
>> $e^2 / (e^2 + e + 1) = 7.389 / 11.107 \approx 0.665$.

## 4
```python
import torch
z = torch.tensor([2.0, 1.0, 0.0])
p = torch.softmax(z, dim=-1)              # tensor([0.6652, 0.2447, 0.0900])
logp = torch.log_softmax(z, dim=-1)       # use this for losses: more stable
loss = torch.nn.functional.cross_entropy(z[None], torch.tensor([0]))

def softmax_stable(z):
    z = z - z.max(-1, keepdim=True).values   # shift: avoids overflow
    e = z.exp()
    return e / e.sum(-1, keepdim=True)
```

**Numerical care.** $e^{z}$ overflows for large $z$ in 16 or 32 bits. Subtracting the maximum first is exact in theory and safe in practice. Use the library's fused `log_softmax` or `cross_entropy`, not `log(softmax(z))`.

**Inside attention.** Softmax is applied along each row of the score matrix, so for a context of $n$ tokens it needs $n^2$ entries. Reading and writing these from slow memory is the bottleneck, which FlashAttention (Dao and colleagues, 2022) avoids by computing softmax in blocks with a running maximum and sum, the "online softmax" of Milakov and Gimelshein (2018) ([[flash-attention]]).

**Big vocabularies.** With 128,000 tokens, the final softmax is a large matrix product and a large share of small-model cost. Tricks such as sampling-based approximations were common before; modern systems simply compute it exactly on GPUs.

**Choices.**

| Need | Option |
|---|---|
| One class out of many | Softmax |
| Several yes/no labels at once | Independent sigmoids ([[multilabel]]) |
| Sparse output with exact zeros | Sparsemax and relatives |
| Gradients through discrete samples | Gumbel-softmax |

**Failure modes.** Overconfident outputs on unfamiliar inputs; saturation (one probability near 1 gives tiny gradients); and attention concentrating too hard on a few tokens.

?? Why do libraries offer a fused `log_softmax` or `cross_entropy`?
- To make answers less accurate.
- *Computing the log of a softmax separately can underflow to log(0); the fused version stays stable.
- To avoid needing a GPU.
- Because softmax is not differentiable.
>> Combining the log with the softmax lets the library cancel the exponentials safely.

## 5
**A bottleneck in the form itself.** Yang and colleagues (2018) argued that a single softmax over a low-dimensional hidden vector limits which distributions a language model can express, a "softmax bottleneck", and proposed mixing several softmaxes to relieve it.

**Attention that has nowhere to put its weight.** Because softmax weights must sum to 1, a head with nothing useful to read still has to put its weight somewhere. Xiao and colleagues (2023) found that models dump large weight on the first token of a text, acting as an "attention sink", and used this to let models stream through very long text by always keeping those first tokens.

**Replacing it.** Linear attention (Katharopoulos and colleagues, 2020) swaps softmax for a kernel feature map so that cost grows linearly with length rather than quadratically, at some cost in quality. Hybrids, state-space layers ([[ssm]]) and softer variants remain active research ([[long-context]]).

**Sampling gradients.** Jang, Gu and Poole (2017) and Maddison, Mnih and Teh (2017) independently introduced the Gumbel-softmax or "concrete" relaxation, which lets gradients flow through an approximate categorical sample.

Open: whether softmax attention can be replaced by something cheaper without losing quality at scale, and how to make output probabilities honest about what the model does not know ([[calibration]]).

?? What did Xiao and colleagues (2023) observe about attention in language models?
- Attention weights are always uniform.
- *Models put a large share of weight on the first token, acting as an "attention sink", because softmax weights must sum to 1.
- Softmax is never used.
- Attention ignores the first token.
>> The sum-to-one constraint pushes unneeded weight onto a few tokens, often the first.

@@ sampling-stats
say: A sample is the slice of the world you measured, and how well it represents the whole decides what you can conclude.
mixup: A big sample is not the same as a good sample. A huge sample that was collected in a biased way can be more wrong than a small sample chosen at random, and it will look more convincing while being so.
real: Before the 1936 US presidential election the magazine Literary Digest mailed a straw poll to about ten million people and received around 2.4 million replies. It predicted that Alf Landon would beat Franklin Roosevelt comfortably. Roosevelt won in a landslide. The mailing list came from car owners and telephone subscribers, which in the Depression leaned wealthier, and those who replied differed too. George Gallup, with a much smaller but more carefully chosen sample, called the result correctly.

## 1
You want to know whether your whole school likes pizza on Fridays. You cannot ask all 1,200 students, so you ask 30.

Where you ask matters more than how many. Ask 30 people in the pizza queue and you will hear that everyone loves pizza. Ask 30 picked by drawing names from a hat, and you get a fairer picture. The 30 are your **sample**. All 1,200 are the **population**.

Even a fair sample is not perfect. Draw another 30 and the answer shifts a little, just by luck. The more you ask, the less luck matters.

So there are two questions to keep apart. Did I pick the sample fairly? And is it big enough that chance does not swamp the answer? A lot of the care in science and in AI evaluation is these two questions.

?? You survey only people in the pizza queue about pizza. What is the main problem?
- The sample is too large.
- *The sample was not chosen fairly: it leaves out people who do not like pizza.
- You asked the wrong season.
- Pizza cannot be measured.
>> A biased way of choosing gives a skewed answer, however many people you ask.

## 2
A **population** is everything you want to know about. A **sample** is the part you measured. **Sampling** is how you choose it.

- **Random sampling**: every member has an equal chance of being picked. It avoids hidden patterns in the choice.
- **Convenience sampling**: whoever is easy to reach. Cheap and often biased.
- **Stratified sampling**: split into groups first, then sample from each, so small groups are not missed.

Two kinds of error follow.

- **Sampling noise** (random): the luck of the draw. It shrinks as the sample grows, roughly in proportion to $1/\sqrt{n}$.
- **Bias** (systematic): a flaw in how you chose or measured. More data does not cure it ([[selection-bias]]).

**Where you meet it.** Every benchmark score is an average over a sample of questions. An A/B test samples users. A training set is a sample of text or images from the world ([[data-bias]], [[web-text]]). The average of a sample is your best guess at the population's average, and its spread says how far to trust that guess ([[average]]).

**What it is not.** A sample's average is not the population's average, only an estimate of it.

**How to think about it.** Ask three questions of any number: *Who was in the sample? How was it chosen? How many?* Those lead on to [[confidence-intervals]] (how wide the doubt is), [[clt]] (why sample averages are bell-shaped), [[sgd]] (training on small random samples called mini-batches) and [[causality]].

?? What does increasing the sample size reduce?
- Bias from a flawed selection method.
- *Random sampling noise.
- The need for a population.
- The number of questions.
>> More data averages out luck but cannot fix a systematically skewed way of choosing.

## 3
**A sample estimate.** A school has 1,000 students and 60% like pizza, though you do not know it. You pick 100 at random and find 55 who do. Your estimate is 0.55.

**How far off might it be?** The standard error of a proportion is

$$\text{SE} = \sqrt{\frac{p(1-p)}{n}} = \sqrt{\frac{0.55 \times 0.45}{100}} \approx 0.050.$$

A rough 95% range is the estimate plus or minus about two standard errors: $55\% \pm 10$ points, so 45% to 65%. The true 60% sits inside, as it should most of the time.

**Four times the sample, half the doubt.** With $n = 400$: $\sqrt{0.2475/400} \approx 0.025$, so $\pm 5$ points.

| Sample size | Standard error | Rough 95% range |
|---|---|---|
| 25 | 0.099 | ±19.5 points |
| 100 | 0.050 | ±10 |
| 400 | 0.025 | ±5 |
| 1,600 | 0.012 | ±2.5 |

**A benchmark.** A model answers 350 of 500 questions correctly: 70%. $\text{SE} = \sqrt{0.7 \times 0.3 / 500} \approx 0.02$, so about $\pm 4$ points. A model scoring 72% on the same 500 is not clearly better.

**Bias beats size.** The Literary Digest had 2.4 million replies. Standard error from size alone would have been tiny (under 0.1 points), yet the poll was off by about 18 points on the winner's share. The error was bias.

?? A model gets 70% of 500 questions right. Roughly how wide is its 95% range?
- ±0.4 points
- *About ±4 points
- ±20 points
- It has no range.
>> Standard error is about 2 points, and two standard errors is about 4.

## 4
```python
import numpy as np
rng = np.random.default_rng(1)

correct = rng.random(500) < 0.7                 # pretend results: 500 questions
def ci(x, n_boot=10_000):
    means = [rng.choice(x, size=len(x), replace=True).mean() for _ in range(n_boot)]
    return np.percentile(means, [2.5, 97.5])
print(correct.mean(), ci(correct))              # roughly (0.66, 0.74)
```

This is the **bootstrap**: resample your sample with replacement many times and see how much the average moves ([[bootstrap]]). It works for almost any statistic, with no formula.

**In machine learning.**

- **Splits**: hold out a random test set; for time-ordered data, split by time instead, so the future does not leak into training ([[leakage]], [[validation-set]], [[test-set]]).
- **Stratify** by class to keep rare classes in every split, and use cross-validation when data is small ([[cross-validation]]).
- **Mini-batches**: each training step uses a random sample of examples as a noisy estimate of the full gradient ([[sgd]]).
- **Weighting**: if your sample over-represents some group, reweight so the estimate matches the population.

**Debugging checklist.** Compare the distribution of key features in your sample with the real world; check that test questions were not seen in training ([[contamination]]); report intervals; and examine results by subgroup.

**Failure modes.** Selection bias; survivorship (only seeing cases that stayed); non-response (those who reply differ from those who do not); tuning many times on one test set until it no longer represents unseen data; and treating correlated examples (many near-duplicates) as independent.

?? Why are time-ordered datasets usually split by date, not at random?
- Random splits are slower.
- *A random split would put future information in training and test the model on the past, giving over-optimistic scores.
- Dates cannot be sampled.
- It guarantees a larger test set.
>> Random splitting leaks the future into training, which real use never allows.

## 5
**Are test sets representative?** Recht and colleagues (2019) built new test sets for CIFAR-10 and ImageNet following the original collection process and found that accuracy of well-known models dropped noticeably, even though the ranking of models stayed mostly the same. They argued that small distribution differences, not just overfitting to the old test set, explain the drop.

**Label errors in famous test sets.** Northcutt, Athalye and Mueller (2021) estimated that around 3% of labels across ten widely used test sets are wrong, enough to change which model looks best.

**Dataset bias.** Torralba and Efros (2011) showed that image datasets are so distinct that a classifier can tell which dataset a picture came from, a sign that each is a biased sample of the visual world.

**LLM-era sampling.** Web text is a sample of what people write online, filtered again by quality filters ([[data-filtering]], [[web-text]]). It over-represents some languages, regions and styles. Evaluation sets are often small, scraped or reused, and may already be in training data.

Open: how to measure whether a benchmark represents real use, how to build evaluations that stay fresh as models absorb the web, and how to estimate performance on rare but costly cases from few examples.

?? What did Recht and colleagues (2019) find when they recreated the CIFAR-10 and ImageNet test sets?
- Accuracy rose for all models.
- *Accuracy dropped noticeably for well-known models, though their ranking mostly held.
- The models could not be tested.
- The labels were all wrong.
>> Small differences in how the new sets were drawn were enough to lower scores.

@@ os-processes
say: The operating system shares one machine between many running programs, called processes, and keeps them apart.
mixup: A process is not the program. A program is a file sitting on disk; a process is one running copy of it, with its own memory and state. You can run one program as ten processes at once.
real: Unix was created at Bell Labs from about 1969, mainly by Ken Thompson and Dennis Ritchie, and described in a 1974 paper in Communications of the ACM. Its ideas, that every program runs as a separate process and that processes are started and stopped by simple, uniform commands, are still the basis of Linux, macOS and Android today.

## 1
Picture a kitchen with one cook and many orders. The cook chops for order 1 for a minute, stirs the pot for order 2, checks the oven for order 3, then back to order 1. It all seems to happen at once, but there is one cook switching very fast.

A computer works like this. It has a few processing cores, yet you run a browser, music, a chat app and a code editor together. A manager keeps the cook busy, gives each job a turn, and makes sure that one order cannot spoil another's ingredients.

That manager is the **operating system**. Each job in progress is a **process**: a running program with its own workspace. The operating system hands out turns on the processor, hands out memory, and builds walls so a crash in one process does not take down the others.

?? In the kitchen picture, what is the operating system?
- One of the orders.
- *The manager who shares the cook's time and keeps orders apart.
- The oven.
- The recipe book.
>> It decides who runs when, and enforces separation between jobs.

## 2
An **operating system** (OS) manages the hardware and shares it between programs. Its main jobs:

- **Scheduling**: deciding which process uses the processor, for how long.
- **Memory**: giving each process its own private address space, so one cannot read another's data ([[virtual-memory]]).
- **Files and devices**: one uniform way to read disks, networks and GPUs ([[files]]).
- **Protection**: the OS runs in a privileged mode; ordinary programs must ask it, through **system calls**, to touch hardware.

A **process** is a running program plus its state: memory, open files, current position and an identity. A process can contain several **threads** that share its memory ([[threads-async]]).

**Where you meet it.** A model server is a process. A training job is a group of processes, usually one per GPU. A coding agent that runs code starts new processes. When your machine slows down or a job is "killed", the OS is acting.

**What it is not.** The OS is not the applications, and it is not the hardware: it sits between them. And a process is not a program file.

**How to think about it.** The OS is an *illusion maker*: each process believes it owns the whole machine, while the OS quietly shares it. That depends on what a [[computer]] is (a processor, memory and devices) and leads to [[linux]] (the OS most AI servers run), [[cloud]] (rented machines running many processes), [[virtualisation]] and [[docker|containers]] (the same trick, applied to whole systems).

?? Why can a crash in one process usually leave the others running?
- Processes share all their memory.
- *Each process has its own private memory and the OS enforces the boundary.
- The processor repairs crashes.
- Crashes are impossible.
>> Separate address spaces mean a fault in one cannot overwrite another.

## 3
**Time-slicing by hand.** One core, three processes A, B and C, each needing 6 ms of work. The scheduler gives each a 2 ms turn (a *quantum*) in rotation (round robin).

| Time (ms) | Running | Left for A / B / C |
|---|---|---|
| 0 to 2 | A | 4 / 6 / 6 |
| 2 to 4 | B | 4 / 4 / 6 |
| 4 to 6 | C | 4 / 4 / 4 |
| 6 to 8 | A | 2 / 4 / 4 |
| 8 to 10 | B | 2 / 2 / 4 |
| 10 to 12 | C | 2 / 2 / 2 |
| 12 to 14 | A | 0 / 2 / 2 |
| 14 to 16 | B | 0 / 0 / 2 |
| 16 to 18 | C | 0 / 0 / 0 |

Everything finishes by 18 ms (3 × 6, no time lost in this idealised picture), and each process saw progress every 6 ms. To a human it looks simultaneous. Each switch costs a little (saving one process's registers, loading another's), so a very short quantum wastes time and a very long one makes things feel sluggish.

**Process states.** *Running* (on a core), *ready* (waiting for a turn), *waiting* (blocked on disk, network or a user). A process waiting for a reply from a model API uses no processor, so the OS runs something else.

**Starting a process.** On Linux, `fork()` makes a copy of the calling process, and `exec()` replaces the copy with a new program. Each process gets a number, its **PID**. Typing `ps` lists them, `kill 4321` asks process 4321 to stop.

?? In the table, why does every process make progress even though there is one core?
- The core is three times faster than it looks.
- *The scheduler gives each process short turns in rotation, switching quickly.
- Each process runs on a different core.
- The processes are copies of one another.
>> Time-slicing interleaves the work so each advances a little at a time.

## 4
```python
import subprocess, resource

def limits():                                    # runs in the child before the program starts
    resource.setrlimit(resource.RLIMIT_CPU, (5, 5))              # 5 s of CPU
    resource.setrlimit(resource.RLIMIT_AS, (512 * 2**20,) * 2)   # 512 MB of memory

result = subprocess.run(
    ["python3", "-c", "print(sum(range(10**6)))"],
    capture_output=True, text=True, timeout=10, preexec_fn=limits,
)
print(result.returncode, result.stdout)
```

**Typical commands.** `ps aux`, `top` or `htop` (what is running and how much it uses), `kill`, `nice` (lower a process's priority), `nvidia-smi` (which processes hold the GPU), `ulimit` (set limits).

**Isolation tools, from light to heavy.**

| Tool | What it separates |
|---|---|
| Resource limits (`ulimit`, cgroups) | How much CPU and memory a process may use |
| Namespaces | What a process can see (files, other processes, network) |
| Containers ([[docker]]) | Namespaces plus cgroups, sharing the host kernel |
| Sandboxes such as gVisor | A user-space kernel between the process and the host |
| Virtual machines, such as Firecracker | A whole separate kernel on virtual hardware ([[virtualisation]]) |

**Why it matters for agents.** Running code written by a model is running untrusted code. Give it its own process with limits, no secrets in its environment, restricted network access and a time limit ([[sandbox]]).

**Failure modes.** *Zombie* processes that finished but were never collected; *out-of-memory kills*, where the OS ends the biggest consumer; runaway loops that pin a core; and file descriptors leaking until "too many open files". Note that `preexec_fn` is not safe with threads, so prefer `subprocess` options or a wrapper script in larger programs.

?? Why should code written by an AI agent run in its own limited process or container?
- It runs faster there.
- *It is untrusted, so limits and isolation contain mistakes or malicious actions.
- Containers make code correct.
- Processes cannot share files.
>> Isolation and resource limits stop a faulty or hostile program from harming the host.

## 5
**Where it started.** Ritchie and Thompson's 1974 paper described a small system built around a uniform idea: processes, files and pipes. The same structure runs most AI infrastructure now.

**Cheap, strong isolation.** Agache and colleagues (2020) described Firecracker, the lightweight virtual machine monitor behind AWS Lambda and Fargate, which starts a micro virtual machine in a fraction of a second and so gives strong isolation to many short-lived tasks. Google's gVisor takes a different route, intercepting system calls. Both are used to sandbox code that cannot be trusted, including code written by agents ([[sandbox]]).

**The confused deputy.** Hardy (1988) described a program that holds authority and is tricked into using it for someone else, a pattern that returns when an agent with broad permissions follows instructions hidden in a web page ([[prompt-injection]], [[tool-permissions]]).

**Models as operating systems.** Packer and colleagues (2023) proposed MemGPT, which gives a model an OS-like memory hierarchy: a small "main context" and a large external store, with the model itself deciding what to page in and out ([[agent-context]], [[memory-hierarchy]]). Other work treats an agent runtime as a scheduler of many model calls and tool calls ([[agent-runtime]]).

**GPUs as processes.** Sharing one GPU between many jobs safely, with fair scheduling and memory limits, is harder than for CPUs ([[gpu-sharing]]).

Open: how to give agents enough access to be useful while keeping a hard boundary around what they can break, how to schedule workloads of unpredictable length, and what an OS designed for AI agents, rather than people, would look like.

?? What was the key idea of the confused deputy problem described by Hardy (1988)?
- A program that runs too slowly.
- *A program with legitimate authority is tricked into using it on behalf of someone who lacks it.
- Two processes sharing a file.
- A hardware fault.
>> The risk is misdirected authority, which is exactly the worry with powerful agents reading untrusted text.

@@ memory-hierarchy
say: Memory comes in layers, from tiny and instant to huge and slow, and where data sits decides how fast anything runs.
mixup: Fast computers are not fast because of the processor alone. Most of the time, a processor is waiting for data to arrive. Adding more arithmetic power to a machine that is starved of data changes nothing.
real: In 2022 Tri Dao and colleagues published FlashAttention. The arithmetic inside attention was not changed. They re-ordered it so that blocks of numbers stay in the GPU's small, fast on-chip memory instead of being written out to and read back from its much slower main memory. That alone made attention several times faster and let models handle much longer text.

## 1
Think of a desk, a bookshelf and a public library across town.

- The **desk** is tiny, but anything on it is in your hand in a second.
- The **bookshelf** holds far more, but you must stand up and walk to it.
- The **library** has everything, but a trip takes an afternoon.

You work fastest if the pages you are using now are on the desk, the ones you will need soon are on the shelf, and the rest wait in the library.

A computer is built this way. Registers and caches next to the processor are the desk. Main memory is the shelf. Disks and networks are the library. A clever program (and a clever chip) tries to have the right data on the desk at the right moment.

A surprising amount of AI speed is not about how fast the chip can calculate, but about how fast data can be walked from shelf to desk.

?? Why does a program run fastest when the data it needs is on the "desk"?
- The desk holds the most data.
- *Fast memory close to the processor can be reached in a tiny fraction of the time that far memory takes.
- The desk is cheaper per byte.
- The processor cannot use the shelf.
>> Each step down the hierarchy is much slower, so staying near the top saves most of the waiting.

## 2
The **memory hierarchy** is the set of layers a computer uses to store data, each larger and slower than the one above.

| Layer | Typical size | Typical access time |
|---|---|---|
| Registers | a few hundred bytes | under 1 ns |
| L1 / L2 / L3 cache | KBs to tens of MB | 1 to 40 ns |
| Main memory (DRAM) | GBs | about 100 ns |
| SSD | TBs | about 100 µs |
| Hard disk or network | TBs and more | milliseconds |

Fast memory is small because it is expensive and must sit physically close. The hierarchy works because programs show **locality**: they tend to reuse the same data soon (*temporal*) and to use data next to what they just used (*spatial*). So a small fast layer holds the hot part of a big slow one.

**Where you meet it.** Generating text from a large model is limited mostly by how fast the model's weights can be read from GPU memory, not by arithmetic ([[hbm]]). The [[kv-cache]] is a trade between memory and recomputing. Latency numbers for search and storage come from here too ([[latency]], [[search-limits]]).

**What it is not.** It is not a single speed knob: it is a ladder, and you pay at every rung you must use.

**How to think about it.** Ask "where does the data live, and how often must it move?" before asking "how many calculations?". It rests on what a [[computer]] does, extends to [[virtual-memory]] (making the layers look like one big memory), and makes sense of back-of-envelope estimates ([[back-of-envelope]]).

?? What property of programs makes small fast caches useful?
- Programs never reuse data.
- *Locality: programs reuse recent data and data near it.
- Programs only use registers.
- Programs are always small.
>> Because recent and nearby data is likely to be needed again, keeping it close avoids slow trips.

## 3
**Scaling the numbers to human time.** If one L1 cache access (about 1 ns) took 1 second:

| Access | Real time | Scaled |
|---|---|---|
| L1 cache | 1 ns | 1 second |
| Main memory | 100 ns | about 2 minutes |
| SSD read | 100 µs | about 28 hours |
| Hard disk seek | 10 ms | about 4 months |

A trip to the disk is not "a bit slower": it is months against seconds.

**Order of traversal.** A 1,000 by 1,000 grid of numbers is stored row by row. Summing row by row reads neighbours: each memory fetch brings a whole cache line (typically 64 bytes, so 8 doubles) that is all used. Summing column by column jumps 8,000 bytes each step: nearly every read misses the cache. Same arithmetic, often several times slower.

**A GPU example.** A 7-billion-parameter model in 16-bit numbers is 14 GB. To produce one token the GPU must read every weight once. A GPU with memory bandwidth of 2 TB/s takes $14 / 2000 = 0.007$ s, so at best about 143 tokens per second for a single request. The arithmetic needs about 14 billion operations, which a chip doing around 300 trillion per second does in roughly 0.05 ms: about 150 times less. The job is limited by moving data, not by calculating.

**Batching.** If 32 requests share one read of the weights, the cost of the read is split 32 ways, and arithmetic starts to matter.

?? In the GPU example, what limits how fast one request produces tokens?
- The speed of the multiplier.
- *Reading 14 GB of weights from memory for every token.
- The length of the prompt only.
- The number of words in English.
>> Memory bandwidth, not arithmetic, sets the speed when every weight is read once per token.

## 4
```python
import numpy as np, time
a = np.random.rand(4000, 4000)

t = time.time(); a.sum(axis=1); print("row-wise", time.time() - t)     # contiguous reads
t = time.time(); a.sum(axis=0); print("column-wise", time.time() - t)  # strided reads
```

**Arithmetic intensity** is operations performed per byte moved. The **roofline model** (Williams, Waterman and Patterson, 2009) says speed is capped by the smaller of peak compute and (bandwidth × intensity).

- Matrix times vector: about 1 operation per byte of weights in 16-bit. A modern GPU can do roughly 150 operations per byte it can fetch, so this is memory-bound.
- Large matrix times matrix: intensity grows with the matrix size (about $n/3$ operations per byte in 16-bit), so it can be compute-bound.

**GPU layers.** On-chip SRAM (about 20 MB on an A100, extremely fast), then HBM (tens of GB, about 2 TB/s on an A100 and about 3.35 TB/s on an H100), then host memory over a slower link, then disk and network ([[hbm]], [[gpu]]).

**Practical tools.**

- **Tiling**: process blocks that fit in fast memory, reusing them fully before moving on ([[flash-attention]]).
- **Fusing** several operations into one pass so intermediate results never leave the chip ([[compilers]]).
- **Smaller numbers**: [[quantisation]] and [[mixed-precision]] cut bytes moved.
- **Caching**: keep results you will need again ([[caching]], [[kv-cache]]).
- **Profiling**: tools such as `nvidia-smi`, the PyTorch profiler and Nsight show whether a kernel is memory-bound ([[profiling]]).

**Failure modes.** Out-of-memory errors; hidden copies between CPU and GPU; thrashing (data evicted just before reuse); and tuning arithmetic when memory is the real limit.

?? A matrix-vector multiplication reuses each weight only once. What does that make it?
- Compute-bound.
- *Memory-bound: limited by how fast weights can be read.
- Impossible on a GPU.
- Always accurate.
>> Low arithmetic per byte means the chip waits for data.

## 5
**Data movement as the bottleneck.** Wulf and McKee (1995) warned of a "memory wall": processors improve faster than memory, so waiting grows. Ivanov and colleagues (2021) profiled transformers and found that much of their running time goes on moving data between memory layers, not on the matrix multiplications that dominate the operation count.

**Re-designing algorithms around memory.** Dao and colleagues (2022) introduced FlashAttention, which computes exact attention in tiles, never writing the full attention matrix to GPU main memory; later versions (FlashAttention-2, 2023) improved how work is split across the chip. Pope and colleagues (2022) studied how to serve large transformers efficiently, showing that the memory needed for the cache of earlier tokens often dominates cost.

**Hardware.** Chips now stack memory on top of or beside the processor (HBM), put more SRAM on chip, and some designs, such as wafer-scale or large-SRAM accelerators, hold weights entirely in fast memory ([[hbm]], [[ai-chips]]). Researchers also study processing inside memory to avoid movement.

**Models shaped by memory.** Ideas such as grouped-query attention ([[gqa]]) and mixtures of experts ([[moe]]) are partly attempts to reduce what must be read per token.

Open: how far chips can go before memory physics (energy per bit moved) dominates, whether models will be redesigned to need less movement, and how to make long context affordable ([[long-context]]).

?? What did FlashAttention change about attention?
- The mathematics, giving an approximate result.
- *The order of work, keeping blocks in fast on-chip memory to avoid slow reads and writes, with the same exact result.
- It removed the softmax.
- It made models smaller.
>> It is an exact algorithm re-organised around the memory hierarchy.

