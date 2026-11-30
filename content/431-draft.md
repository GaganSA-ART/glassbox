@@ jacobian
say: When a function has many inputs and many outputs, its slopes form a table called the Jacobian matrix, and backpropagation is a chain of multiplications by such tables.
mixup: The Jacobian is not a new kind of derivative. It is the ordinary derivative, written as a grid so that every output gets its own slope with respect to every input. Backpropagation does not build the whole grid; it only ever multiplies a vector by it.
real: Carl Gustav Jacob Jacobi studied these tables of partial derivatives, and especially their determinants, in a long memoir on functional determinants published in 1841, which is why the matrix carries his name. Nearly two centuries later, the same table sits inside every deep-learning framework, though no one writes it out in full.

## 1
Picture a mixing desk in a recording studio. It has a few sliders at the front and a few lights on the back that show how loud each speaker is. Move one slider a tiny bit and several lights change, some a lot, some hardly at all.

To describe the whole desk, one number is not enough. You need a table: for each light, how much does it change if you nudge each slider? Row for light one, row for light two, and a column for every slider.

That table of "how much does this output react to that input" is the **Jacobian**. When a machine has many inputs and many outputs, the Jacobian is the honest description of how it responds to a small nudge. It is the slope, grown up to work with many dimensions at once.

?? What does one entry of a Jacobian tell you?
- How large an input is.
- *How much one particular output changes when one particular input is nudged a little.
- How many outputs there are.
- The average of all the outputs.
>> Each entry is a single slope: one output against one input.

## 2
Take a function that eats a vector of $n$ numbers and returns a vector of $m$ numbers. Its **Jacobian** is the $m \times n$ [[matrix]] whose entry in row $i$, column $j$ is the slope of output $i$ with respect to input $j$:

$$J_{ij} = \frac{\partial f_i}{\partial x_j}$$

Each row is the [[gradient]] of one output. Stack the gradients and you have the Jacobian. When there is just one output, the Jacobian is a single row: the gradient itself. When there is one input, it is a single column: the ordinary [[derivative]], one slope per output.

**What it does.** Near a point, the function behaves like a straight-line map: a small nudge $\Delta x$ in the inputs changes the outputs by about $J\,\Delta x$. The Jacobian is the best straight-line copy of the function at that point.

**How to think about it.** A Jacobian is a local, linear summary of a function. The [[chain-rule]] for many dimensions says that when you chain functions, you multiply their Jacobians. A network is a chain of layers, so its slope is a product of Jacobians, one per layer. That product is what [[backprop]] computes, and [[autodiff]] is the machinery that does it without writing the matrices out.

**What it is not.** It is not the same as the Hessian ([[hessian]]), which holds second derivatives and describes curvature. The Jacobian holds first derivatives only.

?? A function takes 3 numbers and returns 2 numbers. What shape is its Jacobian?
- 3 rows and 2 columns
- *2 rows and 3 columns
- 1 row and 5 columns
- 6 rows and 1 column
>> One row per output (2) and one column per input (3).

## 3
**A Jacobian by hand.** Let $f(x, y) = (x^2 y,\; 5x + y^2)$. Two inputs, two outputs. Differentiate each output with respect to each input:

$$J = \begin{pmatrix} 2xy & x^2 \\ 5 & 2y \end{pmatrix}$$

At the point $(x, y) = (1, 2)$:

$$J = \begin{pmatrix} 4 & 1 \\ 5 & 4 \end{pmatrix}$$

**Check it with a nudge.** At $(1, 2)$, $f = (2, 9)$. Move $x$ by $0.01$, to $(1.01, 2)$. Then $f = (1.0201 \times 2,\; 5.05 + 4) = (2.0402,\; 9.05)$. The change is $(0.0402, 0.05)$. The first column of $J$ times $0.01$ is $(0.04, 0.05)$. The match is close, and it gets closer as the nudge shrinks.

**Why backpropagation never needs the whole matrix.** Suppose a loss is $L = u_1 + 0.5\,u_2$, where $u = f(x, y)$. The loss only cares about one number, so its gradient with respect to $u$ is the short vector $v = (1, 0.5)$. By the chain rule, the gradient with respect to the inputs is $v$ times $J$:

$$\begin{pmatrix} 1 & 0.5 \end{pmatrix} \begin{pmatrix} 4 & 1 \\ 5 & 4 \end{pmatrix} = (4 + 2.5,\; 1 + 2) = (6.5,\; 3)$$

So $\partial L/\partial x = 6.5$ and $\partial L/\partial y = 3$. Check: $L(1, 2) = 2 + 4.5 = 6.5$ and $L(1.01, 2) = 2.0402 + 4.525 = 6.5652$. The change is $0.0652$, close to $6.5 \times 0.01 = 0.065$.

This is a **vector-Jacobian product**: a row vector times a matrix. It costs about as much as running the function once, and no matrix is stored.

?? In the example, what is the gradient of the loss with respect to $x$ at $(1, 2)$?
- 4
- 5
- *6.5
- 9
>> It is $1 \times 4 + 0.5 \times 5 = 6.5$, the upstream vector times the first column of the Jacobian.

## 4
**Two ways to multiply, two costs.** A function from $n$ inputs to $m$ outputs has an $m \times n$ Jacobian.

| Mode | Product | Gives you | Cost for one pass |
|---|---|---|---|
| Forward (JVP) | $J\,v$, with $v$ of length $n$ | One column's worth: how all outputs react to one input direction | About one run of the function |
| Reverse (VJP) | $u^{\top} J$, with $u$ of length $m$ | One row's worth: how one output reacts to all inputs | About one run of the function, plus memory for the intermediate values |

A training loss has one output and millions of inputs (the weights), so reverse mode gets the whole gradient in one pass. That is why deep learning is built on it ([[backprop]]).

**Never build the matrix.** An image classifier with $224 \times 224 \times 3 = 150{,}528$ inputs and 1,000 outputs has a Jacobian of $150{,}528 \times 1{,}000 = 150{,}528{,}000$ entries. At 4 bytes each, that is about 600 MB for one image. Frameworks avoid it and compute only products.

```python
import torch
from torch.autograd.functional import jacobian, vjp

def f(x):                      # x = (x, y)
    return torch.stack([x[0]**2 * x[1], 5*x[0] + x[1]**2])

x = torch.tensor([1.0, 2.0])
print(jacobian(f, x))                      # rows (4, 1) and (5, 4)
_, g = vjp(f, x, v=torch.tensor([1.0, 0.5]))
print(g)                                   # tensor([6.5, 3.0])
```

In JAX the same two products are `jax.jvp` and `jax.vjp`, and `jax.jacrev` and `jax.jacfwd` build the full matrix by repeating them.

**Debugging habits.** If a gradient looks wrong, compare it with a finite-difference estimate on a tiny input. If a product of Jacobians shrinks towards zero or grows without limit across many layers, you have met [[vanishing]] gradients or their opposite, and the size of the Jacobians' largest singular values ([[svd]]) is the thing to look at.

?? Why does reverse mode suit a loss with millions of weights?
- Because it needs no memory.
- *The loss has one output, so one reverse pass gives its slope with respect to every weight.
- Because forward mode cannot be run on a computer.
- Because the Jacobian of a loss is always zero.
>> One output means one row is needed, and one vector-Jacobian product delivers that row.

## 5
**What the Jacobian tells you about a model.** The size of the Jacobian of a network's output with respect to its input measures sensitivity: how much a tiny change in the input can move the answer. Large entries mean fragile behaviour, and that links directly to [[adversarial-examples]] and [[saliency]] maps.

**Using it as a penalty.** Drucker and LeCun (1992) trained networks while also penalising the size of the slope of the output with respect to the input ("double backpropagation"), to improve generalisation. Rifai and colleagues (2011) did something similar for autoencoders, penalising the size of the Jacobian of the encoder so that the learned features changed little under small noise. Hoffman and colleagues (2019) proposed a cheap way to estimate and penalise the Jacobian norm of deep classifiers using random projections, and reported improved resistance to input perturbations.

**Cheap estimates.** The full matrix is too big, so research uses randomness: multiply the Jacobian by random vectors and use the results to estimate its norm or trace, without ever storing it.

**Open questions.**

- How to control Jacobian size in very large models without slowing training much.
- How local sensitivity (a first-order idea) relates to behaviour under large, real-world shifts.
- Which summary of a Jacobian, such as its norm, its largest singular value or its rank, best predicts reliability.

Jacobians are also growing beyond training. Differentiable simulators and scientific models use them to ask how a physical outcome depends on its parameters ([[autodiff]]).

?? What did Rifai and colleagues (2011) penalise in contractive autoencoders?
- The number of layers.
- *The size of the Jacobian of the encoder, so features change little under small input changes.
- The learning rate.
- The size of the dataset.
>> A small encoder Jacobian means small input nudges barely change the learned features.

@@ autodiff
say: Automatic differentiation computes exact derivatives of any program by applying the chain rule to each basic operation it performs and combining the results.
mixup: Autodiff is not numerical differentiation, which nudges inputs and measures the change, and it is not symbolic differentiation, which manipulates formulas. It records the actual operations a program runs and differentiates those, giving exact answers up to ordinary rounding.
real: Seppo Linnainmaa described the reverse mode of automatic differentiation in his 1970 master's thesis in Helsinki, as a way to track rounding errors. Paul Werbos proposed using it for neural networks in the 1970s, and Rumelhart, Hinton and Williams popularised the idea in 1986 as backpropagation. Today it runs inside PyTorch, JAX and TensorFlow every time a model trains.

## 1
Imagine a long recipe: chop, mix, bake, ice. Each step does something small and simple. Now someone asks: "If I add a little more sugar, how much sweeter does the final cake get?"

You could bake a hundred cakes and compare. Or you could reason along the recipe: how much sweeter does the batter get, how much of that survives baking, how much does the icing add? Each step's effect is easy to state. Multiply them together and you have the answer for the whole cake.

**Automatic differentiation** does exactly that for computer programs. Every program is a long recipe of tiny steps, such as add, multiply and sine. The computer knows the effect of each tiny step, so it can follow the recipe and combine them. You write the program; it works out how the answer reacts to every input.

?? What does automatic differentiation take as its starting material?
- A picture of the final result.
- *The list of small operations a program actually performed.
- A table of measured answers.
- A person's guess at the slope.
>> It follows the actual steps of the computation and differentiates each one.

## 2
**Automatic differentiation** (autodiff, or AD) finds the derivative of a function written as a program. Every program, however big, is built from simple operations whose derivatives are known. Autodiff applies the [[chain-rule]] to those operations in order and combines the results.

It is different from two older methods:

- **Numerical**: nudge the input and measure the change. Easy, but inexact, and it needs one extra run per input.
- **Symbolic**: rewrite the formula by algebra, as in a maths class. Exact, but formulas can swell enormously and it struggles with loops and branches.
- **Autodiff**: exact to rounding, and it handles loops, branches and functions with millions of inputs.

**Two directions.**

- **Forward mode** carries a slope along with each value, from inputs to outputs.
- **Reverse mode** runs the program, remembers what happened, then walks backwards from the output, pushing a slope to each input. This is [[backprop]].

**How to think about it.** Autodiff is the chain rule turned into a mechanical habit. Each step in the program has a small [[jacobian]], and the answer is a product of those. Frameworks never write the matrices out; they only compute products. Autodiff is what makes it possible to build a model first and ask about the slopes afterwards ([[frameworks]], [[computation-graph]]).

?? Which method gives exact derivatives of a program with loops and millions of inputs?
- Nudging each input and measuring.
- Rewriting the formula by hand.
- *Automatic differentiation.
- Guessing from past results.
>> Autodiff applies the chain rule to the operations actually run, so it is exact and scales.

## 3
**Reverse mode by hand.** Let $f(x, y) = x y + \sin x$, and evaluate at $x = 2$, $y = 3$.

**Forward pass** (record every step):

| Step | Operation | Value |
|---|---|---|
| $a$ | $x \times y$ | $2 \times 3 = 6$ |
| $b$ | $\sin x$ | $\sin 2 \approx 0.909$ |
| $f$ | $a + b$ | $6.909$ |

**Backward pass.** Start with the slope of $f$ with respect to itself, which is $1$. Walk back, and at each step multiply by that operation's local slope:

- $f = a + b$: both local slopes are $1$, so $\bar a = 1$ and $\bar b = 1$.
- $a = x y$: local slopes are $y = 3$ and $x = 2$. This contributes $1 \times 3 = 3$ to $\bar x$ and $1 \times 2 = 2$ to $\bar y$.
- $b = \sin x$: local slope is $\cos 2 \approx -0.416$. This adds $1 \times (-0.416)$ to $\bar x$.

Note that $x$ is used twice, so its contributions are **added**: $\bar x = 3 - 0.416 = 2.584$, and $\bar y = 2$.

**Check by algebra.** $\partial f/\partial x = y + \cos x = 3 - 0.416 = 2.584$, and $\partial f/\partial y = x = 2$. Both match.

**Why it works.** Each operation only needs its own tiny local slope. The record of the forward pass supplies the values those slopes need, such as $y$ and $x$ above.

?? In the example, why are two contributions added to get the slope for $x$?
- Because $x$ is big.
- *Because $x$ was used in two operations, and each path from $x$ to the output contributes.
- Because $\sin$ always adds three.
- Because the backward pass doubles everything.
>> When a value is used more than once, the slopes along each route to the output add up.

## 4
**A tiny reverse-mode engine.**

```python
import math

class V:
    def __init__(self, val, parents=()):
        self.val, self.grad, self.parents = val, 0.0, parents  # parents: (node, local_slope)
    def __add__(self, o):
        return V(self.val + o.val, ((self, 1.0), (o, 1.0)))
    def __mul__(self, o):
        return V(self.val * o.val, ((self, o.val), (o, self.val)))

def vsin(a):
    return V(math.sin(a.val), ((a, math.cos(a.val)),))

def backward(out):
    order, seen = [], set()
    def topo(n):
        if id(n) not in seen:
            seen.add(id(n))
            for p, _ in n.parents: topo(p)
            order.append(n)
    topo(out)
    out.grad = 1.0
    for n in reversed(order):
        for p, local in n.parents:
            p.grad += n.grad * local          # accumulate over all routes

x, y = V(2.0), V(3.0)
f = x * y + vsin(x)
backward(f)
print(x.grad, y.grad)                          # about 2.584 and 2.0
```

**What the real libraries add.**

| Library | Style | Notes |
|---|---|---|
| PyTorch | Records operations as they run (dynamic graph) | Easy to debug; call `loss.backward()` |
| JAX | Transforms functions: `grad`, `jvp`, `vjp`, `jit` | Functions must be pure; composes well |
| TensorFlow | Tape (`GradientTape`) or compiled graphs | Both styles |

**Costs and traps.**

- **Memory**: reverse mode must store the forward values. Recomputing some instead of storing them trades time for memory ([[grad-checkpointing]], [[activation-memory]]).
- **Non-smooth points**: functions like ReLU have no slope at exactly zero; frameworks pick a convention, usually zero.
- **Silent breaks**: converting to plain numbers, detaching from the graph or using in-place edits can cut the chain, giving zero or missing gradients.
- **Checking**: compare against finite differences on small inputs (`torch.autograd.gradcheck`).

?? Why does reverse mode need to store values from the forward pass?
- To print them for the user.
- *The local slopes of many operations depend on those values, as with $y$ in $x \times y$.
- To make the program run faster.
- Because it works on strings.
>> Local slopes such as $\cos x$ or $y$ are computed from forward-pass values, so they must be kept or recomputed.

## 5
**Where it stands.** Linnainmaa (1970) gave the reverse mode, Werbos (1974 thesis and later work) argued for it in neural networks, and Rumelhart, Hinton and Williams (1986) showed it learning useful internal representations. Baydin and colleagues (2018) wrote the standard survey linking automatic differentiation in machine learning to the older numerical literature. Bradbury and colleagues built JAX (2018) around composable function transformations, and Paszke and colleagues described PyTorch's approach (2017 and 2019).

**Beyond one pass.**

- **Memory**: Chen and colleagues (2016) showed that recomputing parts of the forward pass can cut memory to roughly the square root of the number of layers, at the price of about one extra forward pass.
- **Implicit functions**: when an output is defined as the solution of an equation, or the result of an optimiser, one can differentiate it without unrolling the solver. Blondel and colleagues (2022) gave a modular way to do this in JAX.

**Autodiff spreads into science.** Hu and colleagues (2020, DiffTaichi) built differentiable physics simulators so that parameters such as material properties or control inputs can be tuned by gradient descent. Innes and colleagues (2019) argued for differentiable programming as a bridge between scientific computing and machine learning, in the Julia language.

**Open questions.**

- How to differentiate chaotic systems, where tiny changes grow without limit and gradients become huge and unhelpful.
- How to handle discrete choices, branches and sampling, where exact derivatives are zero or undefined.
- How to cut the memory cost of reverse mode for very long simulations.
- How to give reliable second derivatives and higher derivatives cheaply ([[hessian]]).

?? What did Chen and colleagues (2016) show about memory?
- Reverse mode needs no memory at all.
- *Recomputing parts of the forward pass can cut memory to about the square root of the number of layers, for roughly one extra forward pass.
- Memory use always doubles with depth.
- Only forward mode can be used on GPUs.
>> Storing only some checkpoints and recomputing the rest trades a little extra compute for a large saving in memory.

@@ convexity
say: A convex problem is shaped like a bowl with one lowest point, so going downhill from anywhere reaches the best answer.
mixup: Convex does not mean easy or small. It means there are no false bottoms: every local minimum is the global minimum. Deep networks are not convex, yet they train well anyway, and nobody fully knows why.
real: Cortes and Vapnik published the soft-margin support vector machine in 1995. Training one means solving a convex optimisation problem, so the answer is the same whatever the starting point and whichever sound solver is used. That predictability was a large part of why SVMs became a standard tool in the 1990s and 2000s, before deep networks took over.

## 1
Picture a smooth bowl, like a salad bowl. Drop a marble anywhere on the inside and it rolls down and settles at the very bottom. It does not matter where you let go. There is only one bottom.

Now picture a hilly field with many dips and valleys. A marble dropped on one slope settles in the nearest dip, which may not be the deepest one. To find the best spot you would have to try many starting places, and you would never be quite sure.

A **convex** problem is a bowl. Following the slope downhill is guaranteed to end at the best answer. A non-convex problem is the hilly field, where "downhill" can lead you to a dip that is merely good enough.

?? You drop a marble anywhere in a perfect bowl. Where does it end up?
- At a different place each time.
- Stuck halfway up the side.
- *At the single lowest point.
- It depends on how hard you throw it.
>> A bowl has one bottom, so every downhill path ends there.

## 2
A function is **convex** if the straight line between any two points on its graph never dips below the graph. In symbols, for any two inputs $a$ and $b$ and any weight $\lambda$ between 0 and 1:

$$f(\lambda a + (1-\lambda) b) \le \lambda f(a) + (1-\lambda) f(b)$$

In words: the function at a mix of two points is no higher than the mix of the function values.

**The payoff.** For a convex function, any point where the [[gradient]] is zero is a global minimum. There are no false bottoms. [[gradient-descent]] with a sensible step size reaches the best answer, from any starting point.

**A quick test.** For a function of one variable, convex means the curve bends upwards everywhere, which is the second derivative being never negative. For many variables, the matrix of second derivatives ([[hessian]]) must have no negative curvature in any direction.

**Where you meet it.** Least-squares fitting, [[logistic]] regression and [[svm|support vector machines]] are all convex problems. Many of the ideas around them, such as [[regularisation]] added to a convex loss, keep the bowl shape.

**What it is not.** Convex is not the same as "has one minimum": a flat-bottomed bowl has a whole line of equally good minima, and that is still convex. And it is not a property of a whole model type. Deep networks are not convex, because stacking layers with [[activation]] functions creates hills and saddles. That is the contrast to carry in your head: convex problems are the clean world with guarantees; neural networks are the messy world that works anyway.

?? Which statement is true of a convex function?
- It must have exactly one point where the slope is zero and nowhere else is flat.
- *Any local minimum is also the global minimum.
- It can never be used to train models.
- Gradient descent can only get stuck at the start.
>> Convexity rules out false bottoms, so a local minimum is the best there is.

## 3
**Testing the definition by hand.**

Take $f(x) = x^2$. Pick $a = 0$, $b = 4$, $\lambda = 0.5$. The mix of the points is $2$, and $f(2) = 4$. The mix of the values is $0.5 \times 0 + 0.5 \times 16 = 8$. Since $4 \le 8$, the test passes. (It passes for every choice, so $x^2$ is convex.)

Now take $f(x) = x^4 - 2x^2$. Pick $a = -1$, $b = 1$, $\lambda = 0.5$. The mix of the points is $0$, and $f(0) = 0$. The values are $f(-1) = f(1) = -1$, so the mix of the values is $-1$. Now $0 \le -1$ is false, so $f$ is **not** convex. The curve has two dips, at $x = -1$ and $x = 1$, with a hill between.

**What goes wrong with gradient descent.** For $f(x) = x^4 - 2x^2$, the slope is $4x^3 - 4x$. Use a step size of 0.1.

| Start | Slope | After one step | Ends near |
|---|---|---|---|
| $x = 0.5$ | $4(0.125) - 2 = -1.5$ | $0.5 + 0.15 = 0.65$ | $+1$ |
| $x = -0.5$ | $+1.5$ | $-0.5 - 0.15 = -0.65$ | $-1$ |
| $x = 0$ | $0$ | stays at 0 | stuck on the hilltop |

Two sensible starting points give two different answers (here both dips are equally deep, but in general they would not be), and a third start sits on a hilltop where the slope is zero but nothing is minimal.

**Compare with the bowl.** For $x^2$ the slope is $2x$. With a step of $0.25$, each step multiplies $x$ by $0.5$. From $x = 4$ you get $2, 1, 0.5, \dots$, always towards $0$, whatever the start.

?? In the table, why does starting at $x = 0$ get stuck?
- The step size is too large.
- *The slope there is zero, but it is a hilltop, not a minimum.
- The function is convex there.
- The function is undefined at 0.
>> A zero slope only signals a flat spot; in a non-convex function it can be a peak or a saddle.

## 4
**Convex problems can be handed to a solver.**

```python
import cvxpy as cp
import numpy as np

rng = np.random.default_rng(0)
A, b = rng.normal(size=(50, 10)), rng.normal(size=50)
x = cp.Variable(10)
problem = cp.Problem(cp.Minimize(cp.sum_squares(A @ x - b) + 0.5 * cp.norm1(x)),
                     [x >= -1, x <= 1])
problem.solve()
print(problem.status, problem.value)
```

cvxpy checks that the problem is convex using "disciplined convex programming" rules. If you break a rule, it refuses, which is a useful safety net.

**Useful facts.**

- Sums of convex functions are convex. A convex function plus a convex penalty ([[regularisation]]) stays convex.
- A max of convex functions is convex. A linear function composed with a convex one stays convex.
- The cross-entropy loss of logistic regression ([[cross-entropy]]) is convex in the weights; the same loss through a deep network is not.

**Rates.** For a smooth convex function, gradient descent with a suitable step shrinks the gap to the best value roughly like $1/k$ after $k$ steps. If the function is also strongly convex, meaning it curves up at least a fixed amount everywhere, the gap shrinks geometrically. Second-order methods ([[newton]]) can be much faster when the number of variables is modest.

**Diagnosing.** If a problem you believe is convex gives different answers from different starts, suspect a bug, a non-convex term, or a solver tolerance that is too loose. Check the curvature numerically: all eigenvalues of the Hessian should be non-negative ([[eigen]]).

?? Why does cvxpy reject some problems?
- It cannot add numbers.
- *Its rules only accept problems it can prove are convex, where a solver is guaranteed to find the best answer.
- It works only with integers.
- It needs a GPU.
>> Disciplined convex programming accepts only combinations of functions known to keep the bowl shape.

## 5
**What is known.** Convex optimisation is a mature field: Boyd and Vandenberghe's 2004 textbook set out the theory and the methods that practitioners still use. The soft-margin SVM (Cortes and Vapnik, 1995) is a classic convex machine learning problem.

**The puzzle: deep networks are not convex, yet they train.** Several threads try to explain it.

- **Few bad valleys.** Dauphin and colleagues (2014) argued that in high dimensions the main obstacles are saddle points rather than poor local minima. Choromanska and colleagues (2015) used connections to physics models to argue that, in large networks, most local minima have similar loss to the global one.
- **Over-parameterisation.** Du and colleagues (2019) proved that gradient descent can reach zero training loss in wide enough networks, because training behaves almost like fitting a convex model around the starting weights. Jacot and colleagues (2018) described this regime with the neural tangent kernel ([[kernels]]).
- **Pictures of the landscape.** Li and colleagues (2018) developed ways to draw slices of the loss surface, and showed that features such as skip connections make the surface visibly smoother ([[loss-landscape]]).

**Why the theory is incomplete.** The wide-network results describe training that barely changes the features, whereas real networks learn useful features. Practical settings, such as large learning rates, noise from [[sgd|mini-batches]] and the Adam optimiser ([[optimisers]]), may matter and are hard to analyse.

**Open questions.**

- Which properties of real loss surfaces make them easy to optimise, and how can we test for them?
- Why do solutions found by gradient descent generalise, when many other minima would not?
- Can we design architectures or losses that keep the benefits of depth with more of the guarantees of convexity?

?? What did Du and colleagues (2019) show?
- Deep networks are convex.
- *Gradient descent can reach zero training loss in sufficiently wide networks, because training then behaves almost like a convex problem.
- Saddle points never occur.
- Local minima do not exist in any network.
>> In very wide networks, training stays close to the starting weights, where the problem looks nearly convex.

@@ lagrange
say: To find the best point that also obeys a rule, give the rule a price and add it to the objective, then look for the point where the pull of the goal balances the pull of the rule.
mixup: A Lagrange multiplier is not just a trick to make the algebra work. It has a meaning: the price of the rule, or how much the best achievable value would improve if the rule were relaxed a little.
real: Joseph-Louis Lagrange introduced the method in his 1788 book on analytical mechanics, to describe the motion of systems held together by constraints. Karush (1939) and Kuhn and Tucker (1951) later extended it to rules of the form "at most" or "at least", which is the version used to train support vector machines and to apply fairness limits.

## 1
Imagine you want to stand as close to the middle of a park as possible, but you must stay on a fixed footpath. You cannot walk straight to the middle. You walk along the path and watch your distance. At first it shrinks. Then, at one spot, it stops shrinking and starts growing.

At that spot, the path just touches a circle around the middle, with no room to cut across. Any step along the path takes you further out. You are at the best point the rule allows.

There is also a price to the rule. If the council moved the path a little nearer the middle, you would get a little closer. How much closer, for each step it moves, is the **price of the rule**. That price is what Lagrange's method finds, together with the best point itself.

?? In the park story, why can you not walk straight to the middle?
- You are not fast enough.
- *The rule says you must stay on the path.
- The middle does not exist.
- Parks are always flat.
>> A constraint limits which points you may choose, so the best allowed point is not the best point overall.

## 2
**The problem.** Minimise (or maximise) a goal $f(x)$ subject to a rule $g(x) = 0$.

**Lagrange's idea.** Instead of fighting the rule, price it. Build the **Lagrangian**:

$$\mathcal{L}(x, \lambda) = f(x) - \lambda\, g(x)$$

where $\lambda$ is a number called the **multiplier**. Then look for a point where all the slopes of $\mathcal{L}$ are zero. Setting the slope with respect to $x$ to zero says

$$\nabla f = \lambda\, \nabla g$$

At the best allowed point, the [[gradient]] of the goal points along the gradient of the rule. If it did not, you could slide along the rule and improve the goal. Setting the slope with respect to $\lambda$ to zero just gives back the rule $g(x) = 0$.

**What $\lambda$ means.** It is the rate at which the best value changes if the rule is loosened. Economists call it a **shadow price**.

**Inequalities.** For rules like $g(x) \le 0$, the multiplier must not be negative, and it is zero whenever the rule is not actually binding. These are the Karush-Kuhn-Tucker (KKT) conditions.

**How to think about it.** A constrained problem becomes an unconstrained one in more variables: the original ones plus one price per rule. This is why the idea shows up wherever AI must respect a limit. In a [[svm|support vector machine]], the rules are "every point must be on the correct side with some margin" and the multipliers pick out the few points that matter. In [[fairness]] work, a rule such as "error rates must be nearly equal across groups" gets a price that rises while the rule is broken. It pairs naturally with [[convexity]], which makes the answer you find the best one, not just a candidate.

?? What does the multiplier $\lambda$ measure?
- The number of rules.
- *How much the best value would change if the rule were relaxed a little.
- The size of the dataset.
- The learning rate.
>> It is the shadow price of the constraint.

## 3
**A worked example.** Minimise $f(x, y) = x^2 + y^2$ subject to $x + y = 2$. In words: the point on the line $x + y = 2$ closest to the origin (using squared distance).

Write $g(x, y) = x + y - 2$ and the Lagrangian $\mathcal{L} = x^2 + y^2 - \lambda (x + y - 2)$.

Set the slopes to zero:

- $\partial \mathcal{L}/\partial x = 2x - \lambda = 0$, so $x = \lambda/2$.
- $\partial \mathcal{L}/\partial y = 2y - \lambda = 0$, so $y = \lambda/2$.
- $\partial \mathcal{L}/\partial \lambda = -(x + y - 2) = 0$, so $x + y = 2$.

Substitute: $\lambda/2 + \lambda/2 = 2$, so $\lambda = 2$ and $x = y = 1$. The best value is $1 + 1 = 2$.

**Check by geometry.** The distance from the origin to the line $x + y = 2$ is $2/\sqrt{2} = \sqrt{2}$. Its square is $2$. The answers agree.

**Check the meaning of $\lambda$.** Move the rule to $x + y = 2 + \varepsilon$. The same working gives $x = y = (2 + \varepsilon)/2$, and the best value $(2 + \varepsilon)^2 / 2$. Its slope with respect to $\varepsilon$ at $\varepsilon = 0$ is $(2 + 0) = 2$, which equals $\lambda$. The multiplier is the price: loosen the rule by $\varepsilon$ and the best value changes by about $2\varepsilon$.

**A tiny support vector machine.** One point at $x = 1$ with label $+1$ and one at $x = -1$ with label $-1$. Minimise $\tfrac12 w^2$ subject to $w \cdot 1 + b \ge 1$ and $-(w \cdot (-1) + b) \ge 1$. Adding the two rules gives $2w \ge 2$, so $w \ge 1$. The smallest allowed is $w = 1$, $b = 0$, and both rules are tight, so both points are support vectors with positive multipliers. The gap between the two margin lines is $2/w = 2$, exactly the distance between the points.

?? In the worked example, what are $x$, $y$ and $\lambda$ at the best point?
- $x = 0$, $y = 2$, $\lambda = 0$
- $x = 2$, $y = 0$, $\lambda = 1$
- *$x = 1$, $y = 1$, $\lambda = 2$
- $x = 1$, $y = 1$, $\lambda = 0$
>> Both slope equations give $x = y = \lambda/2$, and the rule $x + y = 2$ forces $\lambda = 2$.

## 4
**Equality constraints with a solver.**

```python
from scipy.optimize import minimize

res = minimize(lambda p: p[0]**2 + p[1]**2, x0=[0.0, 0.0],
               constraints=[{"type": "eq", "fun": lambda p: p[0] + p[1] - 2}],
               method="SLSQP")
print(res.x)            # about [1. 1.]
```

**Methods in practice.**

| Approach | Idea | Typical use |
|---|---|---|
| Penalty | Add $\mu\, g(x)^2$ with large $\mu$ | Quick and simple, but ill-conditioned as $\mu$ grows |
| Lagrangian, solved exactly | Solve for $x$ and $\lambda$ together | Small and medium convex problems; SVM dual |
| Augmented Lagrangian | Lagrangian plus a modest penalty, with $\lambda$ updated each round | Larger problems; basis of ADMM (Boyd and colleagues, 2011) |
| Gradient descent-ascent | Descend on $x$, ascend on $\lambda$, repeat | Constraints inside neural network training |

**The descent-ascent loop.** For a constraint $g(\theta) \le 0$:

```python
for step in range(T):
    loss = task_loss(theta) + lam * g(theta)
    theta -= lr * grad(loss, theta)              # reduce the goal and the violation
    lam = max(0.0, lam + lr_lam * g(theta))      # price rises while the rule is broken
```

If the rule is broken, the price rises and pushes harder; if it holds, the price falls towards zero.

**Failure modes.**

- Oscillation: the two updates chase each other. Smaller steps, averaging, or augmented terms help.
- Non-convex goals: the method finds points where forces balance, which need not be the best ones ([[convexity]]).
- Rules measured on a mini-batch are noisy. Estimate them on larger samples.

**Debugging.** Always report how much each rule is violated on held-out data, not only the final loss. A price that keeps growing means the rule cannot be met with the current model.

?? In the descent-ascent loop, what happens to $\lambda$ while the rule is violated?
- It is set to zero.
- *It increases, putting more weight on meeting the rule.
- It stays fixed forever.
- It becomes negative.
>> Ascent on the multiplier raises the price of the constraint as long as it is broken.

## 5
**Where it stands.** The theory is classical, from Lagrange (1788) through Karush (1939) and Kuhn and Tucker (1951), and the textbook treatment by Boyd and Vandenberghe (2004) shows how the multipliers give a dual problem that is always convex, even when the original is not.

**In modern AI.**

- **Fairness.** Agarwal and colleagues (2018) turned fair classification into a game between a learner and a player who sets the multipliers, and released it in the Fairlearn library. Cotter and colleagues (2019) showed how to train with rate constraints (such as a limit on false positives for a group) that cannot be differentiated directly, by using proxy losses and a Lagrangian.
- **Safe reinforcement learning.** Achiam and colleagues (2017) proposed constrained policy optimisation, which keeps expected costs below a limit while maximising reward. Dai and colleagues (2023) applied a Lagrangian to align language models, balancing helpfulness against a harmlessness cost ([[safety-training]], [[rlhf]]).

**Open questions.**

- Constraints on neural networks are non-convex, so descent-ascent has weak guarantees and can oscillate. Better algorithms are still being found.
- Constraints measured from limited data may fail on new data. How to guarantee satisfaction, not just on average but with high confidence, is hard.
- Which limits can be stated precisely enough to price at all? Many desirable properties, such as "be honest", do not reduce to a number.

?? What did Agarwal and colleagues (2018) do?
- They proved fairness is impossible.
- *They reduced fair classification to a game in which Lagrange multipliers set the weights on the fairness constraints.
- They removed the need for data.
- They invented the SVM.
>> Their reductions approach uses the Lagrangian to turn a fairness rule into reweighting of the training examples.

@@ gaussian
say: The normal distribution, or bell curve, appears whenever many small independent effects add up, and it is fixed completely by its average and its spread.
mixup: Normal does not mean "typical" or "correct", and not everything is normal. Real data often has heavier tails than a bell curve, so extreme events happen far more often than a Gaussian predicts.
real: In 1809 Carl Friedrich Gauss showed that if measurement errors follow the bell curve, then the least-squares method gives the best estimate of the true value. He had used least squares in 1801 to help astronomers find the dwarf planet Ceres again after it was lost in the Sun's glare. The curve is often called Gaussian in his honour, though de Moivre had found it as an approximation to coin-toss counts in 1733.

## 1
Take a hundred people and measure their heights. Most land near the middle. A few are quite short, a few are quite tall, and very few are extreme. Draw a bar for each height and the bars form a hill: high in the middle, falling away smoothly on both sides, the same on the left and right.

Why a hill? Because height is the sum of many small pushes: lots of genes, food, sleep, illness, each nudging up or down a little. When many small independent nudges add up, they tend to cancel out most of the time and rarely all line up the same way.

That hill is the **normal distribution**, also called the bell curve or the **Gaussian**. You can describe it with two numbers: where the middle is, and how wide the hill is.

?? Why do heights make a bell-shaped hill?
- Because everyone is the same height.
- *Many small independent effects add up, and they mostly cancel and rarely all push the same way.
- Because tall people are rare by law.
- Because we only measure adults.
>> Sums of many small independent nudges tend to be bell-shaped.

## 2
The **normal distribution** is a [[distribution]] with a smooth, symmetric bell shape, set by two numbers:

- the **mean** $\mu$, where the middle sits,
- the **standard deviation** $\sigma$, how wide it is ([[average]]).

It is a [[densities|probability density]]: the height of the curve is not a probability, but the area under it between two points is.

$$p(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$$

**The rule of thumb.** About 68% of values fall within one $\sigma$ of the mean, about 95% within two, and about 99.7% within three.

**Why it appears everywhere.**

- **Sums**: add many independent effects and the total is close to normal ([[clt|the central limit theorem]]).
- **Closure**: add two independent normal variables and you get another normal one. Scale or shift one, and it stays normal.
- **Least surprise**: for a given average and spread, the normal curve makes the fewest extra assumptions, because it has the highest entropy of any distribution with that variance. Fitting a Gaussian by [[mle|maximum likelihood]] gives the ordinary mean and spread, and least-squares fitting is maximum likelihood under Gaussian noise ([[regression]]).

**How to think about it.** In AI, Gaussians are the default model of "noise" and "small random variation". The weights of a network start as Gaussian draws ([[initialisation]]). [[diffusion|Diffusion models]] generate images by learning to undo Gaussian noise. [[gmm|Mixture models]], [[kalman|Kalman filters]] and [[gaussian-processes|Gaussian processes]] are all built from it, and [[anomaly|anomaly detection]] often means "far out in the tail of a Gaussian".

**What it is not.** It is not a law of nature that data must obey. Incomes, city sizes and many errors in the wild are much more spread out.

?? About what fraction of normal values lie within two standard deviations of the mean?
- 50%
- 68%
- *95%
- 99.99%
>> The 68-95-99.7 rule: one, two and three standard deviations hold about 68%, 95% and 99.7%.

## 3
**Heights.** Suppose adult heights are normal with mean $\mu = 170$ cm and standard deviation $\sigma = 10$ cm.

**Step 1: standardise.** The **z-score** counts how many standard deviations a value is from the mean:

$$z = \frac{x - \mu}{\sigma}$$

A height of 190 cm gives $z = (190 - 170)/10 = 2$. A height of 155 cm gives $z = -1.5$.

**Step 2: read the area.** The standard normal table gives the fraction below a given $z$:

| $z$ | Fraction below |
|---|---|
| $-2$ | 0.0228 |
| $-1$ | 0.1587 |
| $0$ | 0.5000 |
| $1$ | 0.8413 |
| $2$ | 0.9772 |
| $3$ | 0.9987 |

So between 160 cm and 180 cm ($z$ from $-1$ to $1$): $0.8413 - 0.1587 = 0.6826$, about 68%. Above 190 cm ($z > 2$): $1 - 0.9772 = 0.0228$, about 2.3%, so roughly 1 person in 44.

**Step 3: adding noise.** Two independent noise sources, one with $\sigma = 3$ and one with $\sigma = 4$, are added. The **variances** add, not the spreads:

$$\sigma_{\text{total}} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$$

not $7$. Means simply add.

**A curiosity.** The curve's peak height is $1/(\sigma\sqrt{2\pi})$. For $\sigma = 1$ it is about $0.399$. For $\sigma = 0.1$ it is about $3.99$. A density can be bigger than 1, because only the area has to total 1.

?? A value has $z = 2$. What does that mean?
- It is 2 units above the mean.
- *It is 2 standard deviations above the mean.
- It is twice the mean.
- Its probability is 2.
>> $z$ measures distance from the mean in units of standard deviation.

## 4
**Sampling and fitting.**

```python
import numpy as np
rng = np.random.default_rng(0)
x = rng.normal(loc=170, scale=10, size=100_000)
print(x.mean(), x.std())              # close to 170 and 10
print((x > 190).mean())               # close to 0.0228
mu_hat, sigma_hat = x.mean(), x.std() # these are the maximum likelihood fit
```

**Where Gaussians sit inside AI systems.**

| Place | Detail |
|---|---|
| Weight initialisation | He initialisation draws weights with standard deviation $\sqrt{2/n_{\text{in}}}$; for 512 inputs that is $\sqrt{2/512} = 0.0625$ ([[initialisation]]) |
| Diffusion | Noise is added as $x_t = \sqrt{\bar\alpha_t}\,x_0 + \sqrt{1-\bar\alpha_t}\,\varepsilon$ with $\varepsilon \sim \mathcal{N}(0, I)$ ([[diffusion]]) |
| Regression loss | Squared error equals Gaussian negative log-likelihood, up to constants |
| Mixture models | A weighted sum of Gaussians models clusters ([[gmm]]) |
| Filtering | Kalman filters keep a Gaussian belief about a hidden state ([[kalman]]) |

**Multiple dimensions.** A multivariate Gaussian has a mean vector and a covariance matrix ([[matrix]]); its contours are ellipses along the eigenvectors of the covariance ([[eigen]]).

**Trade-offs and failure modes.**

- **Tails**: a Gaussian says a draw at least 5 sigma above the mean happens about once in 3.5 million. If your data produces them far more often, the model is wrong. Check with a QQ-plot, or fit a Student-t distribution.
- **Outliers**: one extreme value can drag the mean and spread a long way. Use medians or outlier-resistant losses instead ([[outliers]]).
- **Positive quantities**: a Gaussian assigns some probability to negative values, which is wrong for prices or counts. Consider a log transform.
- **Clipped data**: sensors that saturate give a spike at the limit, not a bell.

?? Why can a Gaussian model be dangerous for rare, extreme events?
- Gaussians cannot be computed.
- *Gaussian tails fall off extremely fast, so extreme events are predicted to be far rarer than they are in heavy-tailed real data.
- Gaussians have no average.
- They only work for integers.
>> If real data has heavy tails, a Gaussian badly underestimates the chance of large deviations.

## 5
**History.** De Moivre (1733) found the curve as an approximation to the binomial; Gauss (1809) tied it to least squares and astronomical errors; Laplace proved early forms of the central limit theorem around 1810.

**Gaussians in the foundations of deep learning.**

- **Infinitely wide networks.** Neal (1996) showed that a single-layer network with random weights becomes a Gaussian process as its width grows. Lee and colleagues (2018) extended this to deep networks, giving an exact link between wide networks and kernel methods ([[gaussian-processes]], [[kernels]]).
- **Generative models.** Ho, Jain and Abbeel (2020) trained denoising diffusion models that learn to reverse a fixed Gaussian noising process, and Song and colleagues (2021) cast this as a continuous-time process driven by Gaussian noise ([[diffusion]]).

**Where the Gaussian breaks.**

- **Heavy tails in training.** Simsekli, Sagun and Gurbuzbalaban (2019) measured the noise in stochastic gradients and found it often has heavy tails, not Gaussian ones, which changes how optimisers wander through the loss surface.
- **Heavy tails in weights.** Martin and Mahoney (2021) reported that the weight matrices of well-trained networks develop heavy-tailed spectra, and Martin, Peng and Mahoney (2021) used measures of that tail to compare pretrained models without access to training or test data.
- **Finance and rare events.** Mandelbrot (1963) argued that cotton price changes were far too wild for a normal curve, and heavy-tailed models such as Student-t and stable distributions remain standard for risk.

**Open questions.**

- When are Gaussian assumptions a harmless convenience, and when do they hide risk in a deployed system?
- Can generative models use non-Gaussian noise and gain speed or quality?
- What replaces the Gaussian when the central limit theorem does not apply, such as with dependent or infinite-variance data ([[clt]])?

?? What did Simsekli and colleagues (2019) find about stochastic gradient noise?
- It is exactly zero.
- *It often has heavy tails rather than Gaussian ones.
- It is always perfectly bell-shaped.
- It depends only on the image size.
>> Measured gradient noise showed heavy tails, which challenges the usual Gaussian modelling of SGD noise.

