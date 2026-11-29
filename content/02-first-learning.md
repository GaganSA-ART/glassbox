@@ function
say: A function turns each input into exactly one output, and learning is the search for the right one.
mixup: A function in maths always gives the same output for the same input. A "function" in a program can do other things too, like print or save, and may not.
real: Body mass index, proposed by Adolphe Quetelet in the 1830s, is a function: put in weight and height, and it always returns one number, weight divided by height squared. Doctors around the world use the same function, which is why its results can be compared, and also why its limits apply to everyone equally.

## 1
A vending machine: press B4 and you always get the same packet of crisps. Press B4 again tomorrow: same crisps.

Something goes in, something comes out, and the same input always gives the same output. That kind of machine is called a **function**.

A recipe is a function from ingredients to a cake. A translation app is a function from English to French. An AI that recognises animals is a function from photos to names. Every AI [[model]] is a function.

?? Which of these behaves like a function?
- A die you roll.
- *A calculator's square-root button.
- A friend's mood.
- The weather.
>> The same number in always gives the same answer out.

## 2
A **function** is a rule that gives exactly one output for each input. We write it as $f(x)$, said "f of x": $f$ is the rule, $x$ the input.

**Example.** $f(x) = 2x + 1$. Put in 3 and you get $2 \times 3 + 1 = 7$. Put in 10 and you get 21.

Inputs do not have to be single numbers. They can be lists of numbers, images, sentences. A function can take a photo and give back "cat".

Functions let us say exactly how one thing depends on another: price depends on size, risk depends on age and history.

Here is the sentence that ties this whole site together: **machine learning is the search for a function that turns inputs into the right outputs.** The functions we need, like "photo to animal", are far too complicated to write by hand. So we [[learning|learn]] them.

?? If $f(x) = 3x - 2$, what is $f(4)$?
- 7
- *10
- 12
- 14
>> $3 \times 4 - 2 = 10$.

## 3
**Four ways to describe the same function:**

| Way | Example for $f(x) = 2x + 1$ |
|---|---|
| Formula | $2x + 1$ |
| Table | 0 → 1, 1 → 3, 2 → 5, 3 → 7 |
| Graph | A straight line through (0, 1) climbing 2 for each step right |
| Program | `def f(x): return 2*x + 1` |

**Many inputs.** A house-price function might take three numbers: $f(\text{size}, \text{rooms}, \text{distance})$.

**Chaining functions.** The output of one function can be the input of the next. If $f(x) = x^2$ and $g(x) = x + 3$:

- $g(f(2)) = g(4) = 7$
- $f(g(2)) = f(5) = 25$

Order matters. This chaining, called *composition*, is exactly how deep neural networks are built: each layer is a function, and the network is all of them chained together ([[network]]).

?? With $f(x) = x^2$ and $g(x) = x + 3$, what is $f(g(1))$?
- 4
- 10
- *16
- 7
>> $g(1) = 4$, then $f(4) = 16$.

## 4
Formally, a function $f: A \to B$ assigns each element of the *domain* $A$ exactly one element of the *codomain* $B$. In machine learning the spaces are usually vectors: $f: \mathbb{R}^n \to \mathbb{R}^m$ ([[vector]]).

**Families of functions.** A model is not one function but a family, indexed by [[parameters]] $\theta$:

$$f(x;\, \theta)$$

Each setting of $\theta$ picks out one member of the family. Training searches the family for the member with the lowest [[loss]].

**Why differentiability matters.** If $f$ is smooth in $\theta$, we can compute how a small change in each parameter changes the loss ([[derivative]]), and so search millions of parameters at once. Almost every modern model is built from differentiable pieces for this reason.

```python
import numpy as np
def f(x, theta):                 # a family of functions
    w, b = theta
    return w * x + b

f(3.0, (2.0, 1.0))               # 7.0: one member
f(3.0, (0.5, -1.0))              # 0.5: another
```

In code, prefer *pure* functions for model logic: no hidden state, same output for the same input. It makes results reproducible and testable.

?? In $f(x;\, \theta)$, what does training change?
- $x$, the input.
- *$\theta$, the parameters.
- The symbol $f$.
- Nothing; it only measures.
>> Inputs vary with each example; parameters are what learning adjusts.

## 5
**What families can learn anything?** The universal approximation theorem (Cybenko, 1989, for sigmoid units; Hornik, 1991, more generally) says a neural network with one hidden layer and enough units can approximate any continuous function on a bounded region as closely as you like. It is an existence result. It says nothing about how many units are needed, whether training will find the right weights, or whether the result generalises.

**Other ways to build rich function families.**

- *Kernel methods* place functions in reproducing kernel Hilbert spaces and fit them by solving convex problems.
- The *neural tangent kernel* (Jacot and colleagues, 2018) showed that very wide networks trained by gradient descent behave like kernel methods, a precise bridge between the two views, though it misses the feature learning that makes finite networks powerful.
- The Kolmogorov–Arnold representation theorem (1957) says any continuous function of many variables can be written using sums and functions of one variable. Kolmogorov–Arnold Networks (Liu and colleagues, 2024) turned this into an architecture with learnable one-variable functions on the connections.

Open: which functions are *efficiently* learnable by gradient descent from realistic amounts of data. Some functions can be represented compactly yet are provably hard to learn, and mapping that boundary is a central problem in learning theory.

?? What does the universal approximation theorem guarantee?
- Training will always find the best weights.
- *A wide enough one-hidden-layer network can approximate any continuous function on a bounded region.
- Deeper networks are always better.
- Networks generalise to new data.
>> It promises that a good approximation exists, not that you will find it or that it will generalise.

@@ parameters
say: Parameters are the dials a model learns, and the model is defined by their values.
mixup: Parameters are not inputs. In "price = a × size + b", size is an input that changes with every house; a and b are parameters that are learned once and then fixed.
real: GPT-3, released in 2020, had 175 billion parameters. Meta's Llama 3.1 models came in three sizes, 8 billion, 70 billion and 405 billion parameters. Every one of those numbers was set by training, and together they are the model.

## 1
An old radio has dials. Turn them and the sound changes, from crackle to music.

A model has dials too, sometimes billions of them. Each dial is just a number. Set them badly and the model's guesses are rubbish. Set them well and the guesses are good.

**Learning means turning the dials until the guesses are good.** Nobody turns them by hand. The computer does it, a tiny bit at a time, after every example.

?? In the radio picture, what are the model's dials?
- The examples it learns from.
- *Numbers inside the model that learning adjusts.
- The questions people ask it.
- The computer it runs on.
>> Each dial is a number; learning sets them.

## 2
**Parameters** are the numbers inside a [[model]] that training adjusts. They are also called **weights**.

In the house-price model $\text{price} = a \times \text{size} + b$, the parameters are $a$ and $b$. Choose different values and you have a different model, making different predictions.

The size of a model is usually counted in parameters. A simple model might have a handful. GPT-3, released in 2020, had 175 billion. More parameters can capture more complicated patterns, but they need more data to set well, more computing to train, and more memory and energy to run.

Do not confuse parameters with **hyperparameters**: settings that *people* choose before training starts, such as how big each adjustment should be ([[learning-rate]]) or how many layers to use.

?? In $\text{price} = a \times \text{size} + b$, which are the parameters?
- price and size
- *a and b
- size only
- all four
>> a and b are learned. size is an input and price is the output.

## 3
**Watch the dials work.** Prices in thousands, sizes in square metres.

| $a$ | $b$ | Prediction for 100 m² |
|---|---|---|
| 2 | 50 | $2 \times 100 + 50 = 250$ |
| 3 | 50 | 350 |
| 2 | 0 | 200 |

Each parameter has a job. $a$ is how much each extra square metre adds. $b$ is a base price that every house gets. In a simple model you can read parameters like this. In a neural network, individual parameters usually have no neat meaning on their own; meaning is spread across many of them.

**How many?**

| Model | Parameters |
|---|---|
| Straight line | 2 |
| Small image classifier | A few million |
| GPT-3 (2020) | 175 billion |
| Today's largest models | Hundreds of billions to trillions |

**Memory.** Each parameter is stored as a number taking a few [[bits|bytes]]. At 2 bytes each, 70 billion parameters need about 140 GB.

?? A model is $y = a x + b$ with $a = -1$ and $b = 10$. What does it predict for $x = 4$?
- 14
- *6
- −6
- 40
>> $-1 \times 4 + 10 = 6$.

## 4
Collect all parameters into one vector $\theta$. Training is the search

$$\theta^* = \arg\min_\theta \; \mathcal{L}(\theta),$$

where $\mathcal{L}$ is the average [[loss]] over the training data.

**Counting.** A fully connected layer from $n$ inputs to $m$ outputs has $n \times m$ weights plus $m$ biases. A layer from 4,096 to 4,096 has about 16.8 million parameters.

**Initialisation.** Parameters start random but carefully scaled. Too large and signals explode through many layers; too small and they fade away. Standard schemes (Xavier/Glorot, He) scale the random values by the number of inputs to each unit.

**Training memory is much more than the weights.** With the Adam optimiser in mixed precision you typically store bf16 weights (2 bytes), bf16 gradients (2), an fp32 master copy (4) and two fp32 optimiser moments (8): about 16 bytes per parameter. A 70-billion-parameter model needs over a terabyte just for that, before counting the activations, which is why training is spread across many GPUs.

**Training only some parameters.** Low-rank adaptation (LoRA) freezes the original weights and learns small add-on matrices, often well under 1% as many parameters, for a fraction of the cost.

```python
import torch.nn as nn
layer = nn.Linear(4096, 4096)
sum(p.numel() for p in layer.parameters())   # 16,781,312
```

?? Roughly how many parameters does a fully connected layer from 1,000 inputs to 500 outputs have?
- 1,500
- *500,500
- 1,000,000
- 500
>> $1000 \times 500$ weights plus 500 biases.

## 5
**Many more parameters than needed.** Classical statistics warns that a model with more parameters than data points will overfit. Modern networks break that warning routinely.

- **Double descent** (Belkin and colleagues, 2019): as model size grows, test error first falls, then rises near the point where the model can just fit the data exactly, then falls again as size keeps increasing.
- **The lottery ticket hypothesis** (Frankle and Carbin, 2019): large networks contain small subnetworks that, trained alone from the same starting values, match the full network's accuracy. Pruning can often remove most weights after training.
- **Low intrinsic dimension** (Li and colleagues, 2018; Aghajanyan and colleagues, 2021): training restricted to a random low-dimensional slice of parameter space can reach most of the full performance, and fine-tuning large language models needs remarkably few effective dimensions. This is the theoretical backdrop to LoRA.

**Total versus active.** In mixture-of-experts models, each token is routed through only a few of many expert sub-networks, so the parameters *used* per token can be a small fraction of the total.

**Where knowledge lives.** Elhage and colleagues (2022) showed that networks can store more features than they have dimensions by overlapping them, called *superposition*. This is a major reason individual parameters and neurons are hard to interpret.

Open: a theory that predicts how many parameters a task really needs, and how knowledge is laid out across them.

?? What does the lottery ticket hypothesis claim?
- Training results are random, like a lottery.
- *A large network contains a small subnetwork that can be trained alone to similar accuracy.
- Only one parameter matters.
- Bigger networks always win.
>> The winning "ticket" is a sparse subnetwork with its original starting values.

@@ features
say: Features are what the model sees; the label is the answer it should give.
mixup: Not every model needs people to supply labels. Language models make their own: the "right answer" for each position is simply the next word in the real text.
real: The FICO credit score, widely used by US lenders, is built from a handful of features: myFICO says payment history counts for about 35%, amounts owed about 30%, length of credit history 15%, new credit 10% and the mix of credit types 10%. Which features you choose decides what a model can notice.

## 1
To guess a house's price, you might look at how big it is, how many bedrooms it has and how far it is from the city centre. Those clues are called **features**.

The actual price it sold for is the **label**: the right answer.

Show a learner lots of houses, with both the clues and the answers, and it can learn how the clues lead to the answer. Then, for a new house, it can guess the price from the clues alone.

?? You want to guess whether it will rain tomorrow. Which is the label?
- Today's cloud cover.
- Today's humidity.
- *Whether it actually rained tomorrow.
- The month of the year.
>> The label is the answer you want to predict; the others are clues.

## 2
**Features** are the inputs a model uses: measurable properties of an example. The **label** (or *target*) is the output we want it to predict. One **example** is a set of features together with its label.

For a spam filter, features might be the words in an email, the sender and the time it was sent. The label is "spam" or "not spam".

For years, choosing good features was most of the work in machine learning, a craft called **feature engineering**. Deep learning changed that: networks given raw data, such as pixels, invent their own features along the way ([[representation]]).

Labels are often the expensive part. Someone has to provide the right answers, by marking photos, reviewing transactions or rating replies, and those people make mistakes.

?? In a model predicting whether a loan will be repaid, what is the label?
- The borrower's income.
- *Whether the loan was in fact repaid.
- The amount borrowed.
- The bank's name.
>> The label is the outcome to be predicted; income and amount are features.

## 3
In a table, features are the columns you predict *from* and the label is the column you predict:

| Size | Rooms | Distance | **Price** |
|---|---|---|---|
| 70 | 2 | 8 | **210** |
| 120 | 4 | 12 | **330** |

**Kinds of feature:** numbers (size), categories (neighbourhood), text (the listing description), dates and times.

**Engineering a feature.** A date of sale is not very useful as raw text, but turned into "month" and "day of week" it can reveal seasonal patterns.

**Leakage: the classic trap.** Suppose you include "estate agent's commission" as a feature. Commission is a percentage of the price, so the model learns to read the answer straight from it and looks brilliant. In real use, commission is not known until after the sale, and the model collapses. A feature that would not be available at prediction time must never be used for training.

**Labels from the data itself.** For a language model, take any sentence, hide the next word, and the real next word becomes the label. Every sentence on the internet is a free labelled example, which is why language models can learn from so much ([[learning]]).

?? Why is "agent's commission" a bad feature for predicting house prices?
- It is a percentage.
- It is hard to measure.
- *It is calculated from the price itself and is not known before the sale, so it leaks the answer.
- It is usually small.
>> Leaked features make training results look great and real use fail.

## 4
Conventions: the feature matrix $X$ has shape $(n, d)$ for $n$ examples and $d$ features; labels form a vector $y$ of length $n$.

**Preparing features.**

- *Scaling*: standardise numeric features to mean 0 and standard deviation 1, so no feature dominates just because of its units.
- *Categories*: one-hot encode small sets ([[encoding]]); use learned embeddings for large ones.
- *Missing values*: impute, and often add an "is missing" indicator, because missingness itself can carry signal.

**Leakage, in its forms.** *Target leakage* (a feature computed from the label), *temporal leakage* (using future information), and *train–test contamination* (fitting the scaler on all the data, or duplicates across the split). Fit every preprocessing step on training data only.

**Label problems.** Noise (wrong labels), imbalance (1 fraud in 1,000 transactions), and ambiguity (people disagree). Imbalance in particular breaks naive accuracy ([[metrics]]).

```python
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=0)
scaler = StandardScaler().fit(X_tr)      # fit on training data only
X_tr, X_te = scaler.transform(X_tr), scaler.transform(X_te)
```

?? Why fit the scaler on the training data only, not on all the data?
- It is faster.
- *Fitting on all data lets information from the test set leak into training.
- Scalers only work on small datasets.
- Test data cannot be scaled.
>> The test set must stay unseen in every step, including preprocessing.

## 5
**From engineered to learned features.** Bengio, Courville and Vincent's review *Representation Learning* (2013) framed the shift: the central problem became learning representations that make later tasks easy, rather than designing features by hand.

**Cheaper labels.**

- *Weak supervision*: Snorkel (Ratner and colleagues, 2017) combines many noisy labelling rules and models their agreement to produce training labels without hand-labelling every example.
- *Self-supervision*: masked prediction (BERT, Devlin and colleagues, 2018) and contrastive learning (SimCLR, Chen and colleagues, 2020) create labels from the data's own structure. Next-token prediction is the most successful instance.

**Wrong features that work.** Networks can latch onto features that happen to predict the label in training data but not in the world, like background texture instead of object shape. Work on *spurious correlations* and *shortcut learning* studies how to detect and prevent this.

**Beyond labels.** For assistants, the target is often not a single correct answer but which of two answers people prefer ([[rlhf]]), turning the label from a fact into a judgement.

Open: a measure of what makes one representation better than another before you know the downstream task.

?? How does self-supervised learning get its labels?
- From paid human annotators.
- *From the structure of the data itself, for example by hiding part of an input and predicting it.
- From a set of hand-written rules.
- From a reward signal.
>> The data supplies its own targets.

@@ loss
say: Loss is one number for how wrong the model is, and training makes it smaller.
mixup: A low loss on the training examples does not mean a good model. It might simply have memorised them, so it must also be checked on examples it has never seen.
toy: loss
real: Weather services score rain forecasts with the Brier score, proposed by Glenn Brier in 1950: the average squared gap between the forecast probability and what happened (1 for rain, 0 for none). A forecaster who says 70% and sees rain loses 0.09; one who says 10% loses 0.81. A loss turns "how wrong?" into a number you can improve.

## 1
Throw a dart. How far did it land from the bullseye? That distance tells you how wrong your throw was.

**Loss** is that distance for a model: one number that says how wrong its guesses were. If it guesses a house costs 300 and it really costs 330, it was 30 off.

Add up how wrong it was across lots of examples and you get its total loss. Zero would mean perfect.

Training a model is a game with one rule: make that number smaller.

?? A model's loss goes down during training. What does that mean?
- It is getting slower.
- *Its guesses are getting closer to the right answers on the examples it is learning from.
- It has stopped learning.
- It is using fewer examples.
>> Lower loss means smaller mistakes, at least on the training examples.

## 2
A **loss** (also called a *loss function*, *cost* or *error*) measures the gap between a model's [[prediction|predictions]] and the right answers, usually averaged over many examples. Lower is better.

Choosing the loss is choosing what "good" means:

- Should a guess that is off by 10 count twice as bad as one off by 5, or four times as bad?
- Should a confident wrong answer be punished more than a hesitant one?

Different answers give different losses, and train different models.

Training means adjusting the [[parameters]] to make the loss smaller. But watch out: a model can get a tiny loss on its training examples by memorising them, and still be bad on new ones. That is why we always check on examples it has not seen ([[generalisation]]).

?? Why does the choice of loss matter?
- It changes how fast the computer runs.
- *It decides which kinds of mistakes the model tries hardest to avoid.
- It sets how many parameters there are.
- It does not matter; all losses are the same.
>> The loss is the definition of "wrong" the model is trained to reduce.

## 3
**A worked example.** A model predicts three temperatures:

| Predicted | Actual | Error | Error² |
|---|---|---|---|
| 24 | 27 | −3 | 9 |
| 30 | 29 | +1 | 1 |
| 18 | 18 | 0 | 0 |

- **Mean absolute error** averages the sizes of the errors: $(3 + 1 + 0)/3 \approx 1.33$.
- **Mean squared error** averages the squares: $(9 + 1 + 0)/3 \approx 3.33$.

Squaring does two things. It makes all errors positive, and it punishes big misses far more than small ones: being 3 off counts nine times as much as being 1 off.

**For categories,** the loss uses the probability the model gave the right answer. If it said "cat: 90%" and it was a cat, the loss is small. If it said "cat: 10%" and it was a cat, the loss is large. That loss is called *cross-entropy*, and it is a measure of the model's [[surprise]] at the truth.

Try moving the predictions below and watch both losses change.

?? Predictions are 5 and 7. The true values are 4 and 9. What is the mean squared error?
- 1.5
- *2.5
- 3
- 5
>> Errors are 1 and −2; squares 1 and 4; average 2.5.

## 4
**The standard losses.**

- *Mean squared error*: $\text{MSE} = \frac{1}{n}\sum_i (\hat y_i - y_i)^2$
- *Mean absolute error*: $\text{MAE} = \frac{1}{n}\sum_i |\hat y_i - y_i|$
- *Huber*: squared for small errors, absolute for large ones; robust to outliers but still smooth.
- *Cross-entropy* for classification: $-\frac{1}{n}\sum_i \log p_\theta(y_i \mid x_i)$

**Why these?** Minimising MSE is the same as maximum-likelihood estimation if errors are Gaussian noise; minimising cross-entropy is maximum likelihood for categorical outcomes. Both are smooth, so we can follow their [[gradient]].

```python
import numpy as np
y, yhat = np.array([27, 29, 18]), np.array([24, 30, 18])
mse = np.mean((yhat - y) ** 2)       # 3.33
mae = np.mean(np.abs(yhat - y))      # 1.33

p_true = np.array([0.9, 0.6, 0.1])   # probability given to the correct class
ce = -np.mean(np.log(p_true))        # 0.97 nats
```

**Loss versus metric.** We *train* on a smooth loss because the optimiser needs gradients. We *report* metrics people care about, like accuracy or recall, which are often not smooth ([[metrics]]). The two can disagree, and you should watch both.

?? Minimising mean squared error is equivalent to maximum likelihood under which assumption about the errors?
- They are always positive.
- *They are Gaussian (normally distributed) noise.
- They are uniformly distributed.
- There are no errors.
>> The Gaussian log-likelihood is a negative squared error plus a constant.

## 5
**Losses that reward honesty.** A *proper scoring rule* is one whose expected value is best when the forecaster reports their true beliefs (Gneiting and Raftery, 2007). Log loss and the Brier score are proper; that is why probabilistic models are trained on them.

**Surrogates.** What we care about, such as "number of mistakes", is often flat with sudden jumps, so it gives no gradient. We train on smooth *surrogate* losses, like cross-entropy or hinge loss, whose minimisers line up with the true objective under conditions studied in statistical learning theory.

**Landscapes.** The loss as a function of all parameters is a surface in millions of dimensions. Li and colleagues (2018) visualised slices of it and showed that architectural choices like skip connections make it markedly smoother and easier to descend.

**Learned losses.** In preference training, the loss is not written by hand but learned: a *reward model* trained on human comparisons scores outputs, and the language model is optimised against it ([[rlhf]]).

**Goodhart's law.** When a measure becomes a target, it stops being a good measure. Krakovna and colleagues (2020) collected many examples of *specification gaming*: systems that drove their objective down in ways their designers never intended, such as a simulated boat circling forever to collect points instead of finishing the race.

Open: writing objectives that capture what people actually want, which is the heart of [[alignment]].

?? What is a "proper scoring rule"?
- Any loss that is always positive.
- *A scoring rule whose expected score is best when the forecaster reports their true probabilities.
- A rule used only in sports.
- A loss with no gradient.
>> It removes any incentive to exaggerate or hedge.

@@ line
say: A line is the simplest pattern there is: a fixed step up for every step across.
mixup: In AI, "linear" usually means "a straight line, or a flat plane in more dimensions". It does not mean "in a sequence" or "step by step".
toy: line
real: Many ride-hailing fares are close to a straight line: a base charge plus a fixed rate per kilometre plus a rate per minute. The base is the intercept and the rates are slopes, which is why longer trips cost predictably more.

## 1
A taxi costs 3 just to get in, and 2 more for every kilometre.

- 1 km costs 5.
- 2 km costs 7.
- 3 km costs 9.

Draw those as dots on a grid, with kilometres along the bottom and cost up the side, and they line up perfectly in a straight **line**.

How steep the line is, 2 more for each kilometre, is called its **slope**. Where it starts, 3, is called the **intercept**.

Lots of real patterns are roughly like this, which is why lines are the first tool in AI.

?? In the taxi example, what is the slope?
- 3, the starting cost.
- *2, the extra cost for each kilometre.
- 9, the cost of 3 km.
- 1, the first kilometre.
>> The slope is how much the cost rises for each step along.

## 2
A straight line follows the rule

$$y = m x + c$$

- $m$ is the **slope**: how much $y$ changes when $x$ goes up by one.
- $c$ is the **intercept**: the value of $y$ when $x$ is zero.

A positive slope goes uphill, a negative one downhill, and a slope of zero is flat.

Lines matter in AI because they are the simplest pattern that is still useful. They are easy to compute, easy to explain ("each extra room adds 20,000") and they are the building block of far bigger models. Even a neural network is mostly made of lines; the clever part is adding small bends between them so it can follow curves too ([[activation]]).

?? What does a slope of −2 mean?
- $y$ goes up by 2 for each step in $x$.
- *$y$ goes down by 2 for each step in $x$.
- The line is flat.
- The line starts at −2.
>> Negative slope means downhill.

## 3
**Finding the slope from two points.** Take $(1, 5)$ and $(3, 9)$.

- *Rise*: $9 - 5 = 4$.
- *Run*: $3 - 1 = 2$.
- *Slope*: rise ÷ run $= 4 / 2 = 2$.

**Finding the intercept.** Put one point into $y = 2x + c$: $5 = 2 \times 1 + c$, so $c = 3$. The line is $y = 2x + 3$.

**Slope is a rate.** Pounds per kilometre, degrees per hour, marks per hour of study. Whenever you hear "per", a slope is nearby.

**More than one input.** With two inputs, $\text{price} = 2 \times \text{size} + 30 \times \text{rooms} + 50$, the picture becomes a flat tilted sheet instead of a line, with a separate slope for each input. With more inputs it is a flat "sheet" in more dimensions than we can draw, but the maths is the same.

**Real data is messy.** Real points scatter around a line rather than sitting on it. Choosing the line that fits them best is the next idea: [[fitting]].

Drag the sliders below to see slope and intercept at work.

?? A line passes through $(0, 4)$ and $(2, 10)$. What is its slope?
- 2
- *3
- 4
- 6
>> Rise 6 over run 2 is 3.

## 4
With many inputs, a line becomes a **linear function** of a [[vector]] $x$:

$$y = w \cdot x + b = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

Strictly, the $+ b$ makes it *affine*; everyone in machine learning still calls it linear.

**Geometry.** The set of points where $w \cdot x + b = 0$ is a *hyperplane*: a line in 2D, a plane in 3D. A linear classifier labels points by which side of that hyperplane they fall. Data that a single hyperplane can split perfectly is called *linearly separable*.

**Slope is constant.** A line has the same slope everywhere. Curves do not, and measuring the slope of a curve at a single point is what a [[derivative]] does.

**The baseline.** A linear model is the first thing to try on almost any prediction problem: fast to train, hard to overfit badly, and its weights can be read directly.

```python
import numpy as np
w, b = np.array([2.0, 30.0]), 50.0
x = np.array([100.0, 3.0])          # size 100, rooms 3
w @ x + b                            # 340.0
```

?? What does the set of points where $w \cdot x + b = 0$ look like in three dimensions?
- A point.
- A line.
- *A flat plane.
- A sphere.
>> In $d$ dimensions it is a flat surface of dimension $d - 1$.

## 5
Linear models are a century-old tool that keeps turning up at the research frontier.

- **Generalised linear models** (Nelder and Wedderburn, 1972) unified linear, logistic and Poisson regression as a linear function passed through a link function. Logistic regression is still a workhorse in finance and medicine.
- **Linear probes** (Alain and Bengio, 2016): train a linear classifier on a network's internal activations to test whether some property is readable there. A large share of interpretability research rests on this simple tool.
- **The linear representation hypothesis**: many concepts inside large models appear to correspond to *directions* in activation space, so that adding a direction can steer behaviour. Park and colleagues (2023) formalised the idea; work on steering vectors and sparse autoencoders builds on it.
- **Linearisation**: the neural tangent kernel describes wide networks as approximately linear in their parameters near initialisation, which makes some training dynamics exactly solvable.

Open: how far "concepts are directions" holds. Some features have been found to be non-linear, for example circular representations of days of the week, so the hypothesis is at best partly true.

?? What is a "linear probe" used for?
- Training a network from scratch.
- *Testing whether some property can be read from a network's internal activations with a simple linear classifier.
- Making a network faster.
- Drawing graphs of data.
>> If a linear classifier can decode it, the information is present in an accessible form.

@@ fitting
say: Fitting a line is the whole of machine learning in miniature: guess, measure, adjust.
mixup: The best-fitting line does not have to pass through any of the data points. It runs through the middle of the cloud, balancing the errors.
toy: fit
real: In 1929 Edwin Hubble plotted the distances of nearby galaxies against the speed at which they move away and fitted a straight line through the points. The line's slope, now called the Hubble constant, was the first evidence that the universe is expanding. His estimate was about seven times too high because the distances were off, but the fitted line pointed the right way.

## 1
Draw dots for some houses: size along the bottom, price up the side. They roughly climb from left to right, but not in a perfect line.

Lay a ruler over them. Wiggle it, tilt it, slide it up and down, until it runs through the middle of the cloud of dots, with some dots above it and some below.

You have just done what a machine does when it learns: you tried a line, judged how far the dots were from it, and adjusted. **That is learning, in its simplest form.**

Now, for a new house, you can read its likely price straight off your ruler.

?? When you wiggle the ruler to fit the dots, what are you trying to do?
- Make the line pass through the first dot.
- *Get the line as close as possible to all the dots overall.
- Make the line as steep as possible.
- Touch every dot.
>> The best line keeps the overall distance to the dots small, not perfect for any one dot.

## 2
**Fitting a line** means finding the slope and intercept, the line's [[parameters]], that make its predictions as close as possible to the data. "As close as possible" is made exact by a [[loss]], usually the mean squared error.

Once fitted, the line makes predictions for new cases: for a 120 m² house, go up from 120 to the line and read off the price.

This is called **linear regression**. It is more than two hundred years old and still used everywhere, from economics to engineering.

And it contains every ingredient of modern AI: a [[model]] (the line), parameters (slope and intercept), [[data]] (the dots), a loss (how far off the line is), and a way to improve. A chatbot is the same recipe with billions of parameters instead of two.

?? Which ingredient of machine learning is the "mean squared error" in line fitting?
- The model.
- The data.
- *The loss.
- The parameters.
>> It scores how wrong the line's predictions are.

## 3
**Three points:** $(1, 2)$, $(2, 4)$, $(3, 5)$.

*Try* $y = x + 1$. Predictions 2, 3, 4. Errors 0, −1, −1. Squared errors 0, 1, 1. MSE $= 2/3 \approx 0.67$.

*Try* $y = 1.5x + 0.67$. Predictions 2.17, 3.67, 5.17. Errors 0.17, −0.33, 0.17. MSE $\approx 0.056$, more than ten times better.

That second line is in fact the best possible straight line for these points. There are two ways a machine can find it.

**1. A formula.** For straight lines with squared error, there is an exact recipe:

$$\text{slope} = \frac{\sum (x - \bar x)(y - \bar y)}{\sum (x - \bar x)^2}, \qquad \text{intercept} = \bar y - \text{slope} \times \bar x$$

where $\bar x$ and $\bar y$ are the averages. Here $\bar x = 2$, $\bar y = 11/3$, the top sum is 3 and the bottom sum is 2, so the slope is 1.5.

**2. Step-by-step improvement.** Start with any line, see which way to tilt and shift it to reduce the loss, move a little, repeat. That is [[gradient-descent]]. It is slower for lines but works for *any* model, including ones with no formula, and it is how every neural network is trained.

Below you can fit the line yourself, then press "Let the machine learn" to watch step-by-step improvement do it.

?? Line A has a mean squared error of 4.1 on some data; line B has 1.3. Which fits better?
- Line A
- *Line B
- They fit equally well.
- You cannot tell from the loss.
>> Lower loss means the line's predictions are closer to the data.

## 4
**The closed form.** Stack inputs into a matrix $X$ with a column of ones for the intercept. The least-squares weights solve the *normal equations*:

$$w = (X^\top X)^{-1} X^\top y.$$

In one dimension this reduces to slope $= \operatorname{cov}(x, y) / \operatorname{var}(x)$.

**The gradient.** For $\hat y = a x + b$ and MSE $L$:

$$\frac{\partial L}{\partial a} = \frac{2}{n}\sum (\hat y - y)\,x, \qquad \frac{\partial L}{\partial b} = \frac{2}{n}\sum (\hat y - y).$$

```python
import numpy as np
x = np.array([1., 2., 3.]); y = np.array([2., 4., 5.])

np.polyfit(x, y, 1)                  # [1.5, 0.667]: the closed form

a = b = 0.0; lr = 0.05
for _ in range(2000):
    err = a * x + b - y
    a -= lr * 2 * np.mean(err * x)
    b -= lr * 2 * np.mean(err)
a, b                                  # ≈ (1.5, 0.667): the same line, found step by step
```

**Judging the fit.** Look at the *residuals* (actual minus predicted): they should look like random scatter. A curve in the residuals means a straight line is the wrong shape. $R^2$ reports the share of the variation in $y$ the line explains.

**Outliers** pull hard on squared error. Robust losses (Huber, absolute error) resist them.

**Regularisation.** *Ridge* regression adds $\lambda \lVert w \rVert^2$ to the loss, shrinking weights and stabilising the fit when inputs are many or strongly correlated.

?? A plot of residuals shows a clear U shape. What does that suggest?
- The fit is perfect.
- *A straight line is the wrong shape for this data; the relationship curves.
- There are too few data points.
- The learning rate is too high.
>> Patterned residuals mean the model is missing structure.

## 5
**Origins.** Legendre published the method of least squares in 1805. Gauss published his account in 1809 and said he had used it since 1795, including to predict where the newly lost dwarf planet Ceres would reappear in 1801, a celebrated success. The priority dispute is a classic in the history of science.

**Why least squares?** The Gauss–Markov theorem shows that, if errors have zero mean, equal variance and no correlation, ordinary least squares gives the lowest-variance estimate among all linear unbiased estimators.

**Regularised descendants.** Ridge regression (Hoerl and Kennard, 1970) shrinks all weights; the lasso (Tibshirani, 1996) drives many exactly to zero, selecting features automatically.

**A modern laboratory.** Linear regression is where puzzles of deep learning are studied in miniature.

- With more parameters than data points, gradient descent from zero converges to the *minimum-norm* solution that fits the data, an implicit bias nobody asked for.
- Bartlett and colleagues (2020) characterised when such exact fitting of noisy data still predicts well, called *benign overfitting*.
- Garg and colleagues (2022) trained transformers on prompts made of $(x, y)$ examples and found they perform linear regression *in context*, close to least squares, without any weight updates.

Open: a full account of why fitting noisy data exactly, with huge models, so often works.

?? What implicit choice does gradient descent make when many lines (or planes) fit the training data perfectly?
- A random one.
- The steepest one.
- *Starting from zero, it converges to the solution with the smallest weights (minimum norm).
- It fails to converge.
>> The optimiser's path picks one solution among many, which affects how well it generalises.
