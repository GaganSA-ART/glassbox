@@ baseline
say: A baseline is the simplest sensible answer; a model is only worth having if it beats it.
mixup: Beating a baseline is not the same as being good. A model can beat a weak baseline and still be useless, so pick a baseline that would embarrass you to lose to.
real: When Netflix launched its Prize in 2006, its own recommender, Cinematch, was the baseline: it scored an error (RMSE) of 0.9525 on the test ratings, and the prize went to whoever beat it by 10%. It took three years. BellKor's Pragmatic Chaos won the $1 million in 2009 with a 10.06% improvement, and Netflix later said it never deployed the full winning blend because the extra accuracy did not justify the engineering cost.

## 1
Before you hire a fortune-teller to forecast tomorrow's weather, try the lazy rule: "tomorrow will be like today". It is right surprisingly often.

If the fortune-teller cannot beat the lazy rule, they are not worth paying.

That lazy rule is a **baseline**: the simplest sensible guess. Every AI model should be compared against one, because "90% correct" means nothing until you know how well doing almost nothing would have done.

?? A model predicts whether it will rain and is right 80% of the time. In your city it is dry 85% of days. What does this tell you?
- The model is excellent.
- *The model is worse than always guessing "dry".
- The model is exactly as good as guessing.
- Nothing at all.
>> The baseline "always dry" scores 85%; the model scores less.

## 2
A **baseline** is a simple reference [[prediction]] used to judge whether a [[model]] adds anything. Common baselines:

- **The average** for numbers: predict the mean house price for every house.
- **The most common class** for categories: predict "not fraud" for every transaction.
- **Persistence** for time series: tomorrow equals today.
- **A simple rule** a domain expert would use, or the system already in place.

A baseline does three jobs. It tells you whether the problem is hard. It catches bugs: a complicated model that does worse than the average is usually broken. And it tells you whether the [[learning]] is worth the cost of building and running a model.

Always report results next to the baseline, measured on the same data in the same way.

?? A complex fraud model is 99.2% accurate. Fraud is 0.5% of transactions. Why is the baseline essential here?
- Fraud models are always 99% accurate.
- *Always predicting "not fraud" already scores 99.5%, so accuracy alone hides that the model may be catching nothing.
- The baseline is the fraud rate.
- Accuracy cannot be measured for fraud.
>> With rare events, the most-common-class baseline sets a very high bar for accuracy, so other measures are needed.

## 3
**A ladder of baselines.** Build up in steps, measuring each on the same validation data ([[validation-set]]):

| Step | Model | Error (example) |
|---|---|---|
| 0 | Predict the average price | 120 |
| 1 | Average price per neighbourhood | 85 |
| 2 | Straight line on size | 70 |
| 3 | Line on size, rooms, distance | 52 |
| 4 | Gradient-boosted trees | 41 |

Each rung tells you something. The jump from 0 to 1 says location matters a lot. The gap between 3 and 4 tells you how much a flexible model buys over a simple one, and whether that gain is worth the extra complexity to run and explain.

**The human baseline.** For tasks people already do (reading scans, routing emails), measure how well people do. It tells you what "good" looks like and how far automation can sensibly go.

?? Your new model's error is 52 and predicting the neighbourhood average gives 85. What can you conclude?
- The model is perfect.
- *The model adds real value beyond location alone.
- Location does not matter.
- The baseline is broken.
>> The model's lower error shows it captures something beyond the simple rule.

## 4
```python
from sklearn.dummy import DummyRegressor, DummyClassifier
from sklearn.metrics import mean_absolute_error
base = DummyRegressor(strategy="median").fit(X_train, y_train)
print("baseline MAE", mean_absolute_error(y_val, base.predict(X_val)))
clf_base = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)
```

**Engineering habits:**

- **Baseline first, always.** It takes minutes and sets the bar every later experiment is judged against ([[experiment-tracking]]).
- **Use the metric that matters.** Accuracy, MAE or RMSE can disagree about which model is better; choose the one tied to the decision ([[metrics]], [[business-metrics]]).
- **Keep the production system as a baseline.** A new model replaces the old one only if it wins in a fair comparison, ideally an online test.
- **Count the cost.** A small gain may not pay for more serving cost, [[latency]] or maintenance; the Netflix Prize is the classic reminder.

?? Why keep the existing production system as one of your baselines?
- It is always the best model.
- *A new model should replace it only if it clearly does better on the same measure.
- Production systems cannot be measured.
- It makes training faster.
>> The real question is never "is this good?" but "is this better than what we have?"

## 5
**Weak baselines distort research.** Several reviews have found that reported progress shrinks once baselines are properly tuned. Dacrema and colleagues (2019) reproduced neural recommendation methods from top conferences and found most could be matched or beaten by simple, well-tuned neighbourhood methods. Similar findings appear in information retrieval (Lin, 2019) and metric learning (Musgrave and colleagues, 2020).

**Strong baselines are a contribution.** Papers that show a simple method done well rivals complex ones, such as linear models on text classification (fastText, Joulin and colleagues, 2016), or "ResNet strikes back" (Wightman and colleagues, 2021) retraining an old architecture with modern training recipes, shift the field's sense of what complexity buys.

**For large models,** the useful baseline is often a smaller or older model with a better prompt, or retrieval added, rather than nothing.

Open: agreed, maintained baselines for each benchmark, so that claims of progress are checked against the best simple method rather than the weakest.

?? What did Dacrema and colleagues (2019) find when reproducing neural recommender papers?
- All results reproduced exactly.
- *Most could be matched or beaten by well-tuned simple methods.
- Neural methods were always ten times better.
- None of the code could be run.
>> Progress measured against weak baselines can be illusory.

@@ mse
say: Mean squared error averages the squares of the mistakes, so big mistakes count far more than small ones.
mixup: Squaring is a choice, not a law. It makes the loss very sensitive to a few large errors; absolute error treats every unit of mistake the same.
real: The method of least squares, which minimises squared error, was published by Adrien-Marie Legendre in 1805; Carl Friedrich Gauss said he had used it since 1795. Gauss used it in 1801 to work out the orbit of the newly discovered dwarf planet Ceres from a handful of observations, and astronomers found it again almost exactly where he predicted.

## 1
You throw five darts at a target. Some land close, one lands far away.

To score how badly you did, you could add up how far each dart missed. Or you could make far misses count extra, by multiplying each miss by itself: a miss of 2 counts as 4, a miss of 10 counts as 100.

That second way is the idea behind **mean squared error**: square each miss, then take the average. It is one of the most common ways to tell a model how wrong it is.

?? Using squared misses, how much does a miss of 3 count?
- 3
- 6
- *9
- 1
>> 3 × 3 = 9; squaring makes large misses grow quickly.

## 2
**Mean squared error (MSE)** is a [[loss]] for predicting numbers. For each example, take the error (prediction minus true value), square it, and average over all examples:

$$\text{MSE} = \frac{1}{n}\sum_{i=1}^{n} (\hat y_i - y_i)^2$$

Why square?

- Errors above and below the truth both count as positive.
- Large errors are punished heavily, which is good when big mistakes are much worse than small ones.
- The maths is smooth, so it works well with [[gradient-descent]].

Its square root, **RMSE**, is back in the original units: an RMSE of 30 for house prices in thousands means "typically off by around 30 thousand". The cost of squaring is sensitivity: a few [[outliers]] can dominate MSE.

?? Why do people often report RMSE rather than MSE?
- RMSE is always smaller.
- *RMSE is in the same units as the thing being predicted, so it is easier to interpret.
- MSE cannot be computed.
- RMSE ignores outliers.
>> Squaring changes the units; taking the root brings them back.

## 3
**Working it through.** True prices: 200, 300, 250. Predictions: 210, 280, 250.

| Example | Error | Squared |
|---|---|---|
| 1 | +10 | 100 |
| 2 | −20 | 400 |
| 3 | 0 | 0 |

MSE = (100 + 400 + 0) / 3 ≈ 166.7. RMSE ≈ 12.9.

**MSE versus MAE.** Mean absolute error averages the plain size of errors: (10 + 20 + 0) / 3 = 10.

Now add one wild error of 100. MAE rises to (10+20+0+100)/4 = 32.5. MSE rises to (100+400+0+10000)/4 = 2,625, an RMSE of about 51. MSE is dragged far more by the single big miss.

**The best constant guess.** If you must predict one number for everyone, MSE is minimised by the **mean** of the targets and MAE by the **median**. This is why mean-based models chase outliers and median-based ones do not.

?? If you must predict the same number for every house, which value minimises MSE?
- The median price.
- *The mean price.
- The most expensive price.
- Zero.
>> The mean is exactly the constant that minimises the average squared error.

## 4
For a straight [[line]] $\hat y = wx + b$, the MSE as a function of the [[parameters]] is

$$L(w,b) = \frac{1}{n}\sum_i (wx_i + b - y_i)^2$$

Its [[partial-derivative|partial derivatives]] are

$$\frac{\partial L}{\partial w} = \frac{2}{n}\sum_i (wx_i+b-y_i)\,x_i, \qquad \frac{\partial L}{\partial b} = \frac{2}{n}\sum_i (wx_i+b-y_i)$$

Setting both to zero gives the least-squares solution in closed form; following them downhill gives [[gradient-descent]].

```python
import numpy as np
def mse(y_hat, y): return np.mean((y_hat - y) ** 2)
def grads(w, b, x, y):
    r = w*x + b - y
    return 2*np.mean(r*x), 2*np.mean(r)
```

**Why MSE is so common:** it is convex for linear models ([[convexity]]), so there is one best answer; and it is exactly what you get from assuming errors follow a bell curve and choosing the most likely parameters ([[mle]]). Alternatives such as Huber loss keep the smoothness near zero and grow only linearly for big errors.

?? Why does minimising MSE correspond to maximum likelihood when errors follow a bell curve?
- Bell curves have no mean.
- *The log of the Gaussian probability of the errors is, up to constants, minus the sum of squared errors.
- Maximum likelihood ignores errors.
- MSE is a probability.
>> Squared error is the negative log-likelihood of Gaussian noise, so minimising one maximises the other.

## 5
**History.** Legendre published least squares in 1805; Gauss's 1809 treatment linked it to the normal distribution, and the Gauss–Markov theorem shows the least-squares estimator has the smallest variance among linear unbiased estimators.

**Decomposition.** Expected squared error splits neatly into squared bias, variance and irreducible noise, which is the formal root of the [[bias-variance]] trade-off. This tidy split is one reason squared error dominates theory.

**Beyond squares.** Choosing a loss is choosing what mistakes cost. Quantile (pinball) loss predicts percentiles instead of the mean, which matters for demand forecasting and risk. Proper scoring rules, such as the Brier score and log loss, reward honest probabilities ([[cross-entropy]]). For heavy-tailed targets, MSE can be dominated by rare points; robust losses are standard there.

**In deep learning,** MSE remains the default for regression and is central to diffusion models, which are trained to predict added noise with a squared-error loss ([[diffusion]]).

Open: learning the loss itself to match real decision costs, rather than defaulting to squares.

?? Into which three parts does expected squared error decompose?
- Mean, median and mode.
- *Squared bias, variance and irreducible noise.
- Training, validation and test error.
- Precision, recall and accuracy.
>> This decomposition underlies the bias–variance trade-off.

@@ generalisation
say: Generalisation is doing well on new examples the model has never seen, not just the ones it learned from.
mixup: Doing well on the training data is not generalisation. A model can memorise every example it was shown and still fail on the next one.
real: Google Flu Trends estimated flu levels from search queries and initially matched official figures well. In the 2012–13 season it predicted more than double the proportion of doctor visits for flu-like illness that the US Centers for Disease Control and Prevention reported. Lazer and colleagues (2014) traced part of the failure to a model that had fitted quirks of past search behaviour which did not carry over to new conditions.

## 1
Two pupils prepare for a maths test. One memorises the answers to last year's paper. The other learns how to solve the problems.

On last year's paper, they both score full marks. On this year's paper, with new questions, only the second pupil does well.

The second pupil **generalised**: what they learned works on things they have not seen before. That is the whole point of machine [[learning]]. A model that only remembers its examples is no better than the first pupil.

?? A model scores 100% on the examples it learned from and 55% on new ones. What is the problem?
- It learned too little.
- *It memorised its examples instead of learning a pattern that carries over.
- The new examples are wrong.
- 55% is excellent.
>> A big gap between seen and unseen examples means it has not generalised.

## 2
**Generalisation** is a [[model]]'s ability to perform well on new data drawn from the same situation as its training data. It is what we actually want; training performance is only a means to it.

We measure it by holding data back: train on one part, and test on examples the model never saw ([[test-set]]). The difference between training error and test error is the **generalisation gap**.

Two things threaten it:

- **[[overfitting]]**: the model fits noise and quirks in the training data.
- **Change**: the world the model is used in differs from the one it learned from. A model trained on last year's customers may not generalise to next year's ([[drift]]).

Generalisation depends on having enough representative [[data]], a model of suitable flexibility, and an honest evaluation.

?? What is the generalisation gap?
- The time between training and deployment.
- *The difference between a model's error on training data and on unseen data.
- The number of missing values.
- The gap between two features.
>> A small gap means what the model learned carries over.

## 3
**A worked picture.** Fit three models to 10 noisy points that really follow a gentle curve:

| Model | Training error | New-data error |
|---|---|---|
| Straight line | 8 | 9 |
| Gentle curve | 3 | 3.5 |
| Wiggly curve through every point | 0 | 14 |

The wiggly curve has zero training error and the worst new-data error. The gentle curve generalises best.

**Why held-out data works.** If the test examples come from the same process as the training examples, and the model never saw them, the test error is a fair estimate of future error. Break either condition (different process, or information leaking from the test set) and the estimate becomes optimistic ([[leakage]]).

**Getting more for less.** When data is scarce, [[cross-validation]] rotates which part is held out, so every example is used for both training and testing.

?? Why is the test error an honest estimate of future performance only if the model never saw the test data?
- Test data is always harder.
- *Any exposure lets the model or its designer adapt to those specific examples, so the score no longer reflects unseen data.
- Models cannot read test data twice.
- It is a legal requirement.
>> Generalisation can only be measured on data that played no part in building the model.

## 4
**What helps a model generalise, in practice:**

- **More and more varied data**, the most reliable lever of all.
- **Appropriate capacity**: a model flexible enough to capture the pattern but not the noise ([[bias-variance]]).
- **[[regularisation]]**: penalties on complexity, dropout, weight decay.
- **[[early-stopping]]**: stop training when validation error starts rising.
- **Augmentation**: create variations of training examples, such as flipped or cropped images ([[augmentation]]).
- **Honest splits**: by time for forecasting, by customer or patient for grouped data, so near-duplicates do not straddle train and test.

```python
from sklearn.model_selection import GroupKFold, TimeSeriesSplit
# Split by customer so the same customer never appears on both sides
for tr, te in GroupKFold(n_splits=5).split(X, y, groups=df["customer_id"]):
    ...
```

**In production**, generalisation is tested every day. Monitoring compares live inputs and outcomes with what the model was trained on and flags when they diverge ([[monitoring]], [[drift]]).

?? You are predicting hospital readmissions and each patient has several visits. How should you split the data?
- Randomly by visit.
- *By patient, so no patient appears in both training and test data.
- By visit date only.
- It does not matter.
>> Splitting by visit lets the model recognise patients rather than learn patterns that carry over to new ones.

## 5
**Classical theory.** Statistical learning theory bounds the generalisation gap in terms of model capacity and sample size: VC dimension (Vapnik and Chervonenkis), Rademacher complexity, PAC learning (Valiant, 1984). The intuition: with enough data relative to capacity, training error approaches test error.

**The deep learning puzzle.** Zhang and colleagues (2017) showed standard image networks can perfectly fit random labels, so their capacity is enormous, yet on real labels they generalise well. Classical bounds cannot explain this. Proposed explanations include implicit regularisation by stochastic gradient descent, flat minima, margin-based bounds and the [[double-descent]] phenomenon, where test error falls again as models grow past the point of fitting training data exactly (Belkin and colleagues, 2019).

**Out-of-distribution generalisation.** Recht and colleagues (2019) rebuilt ImageNet's test set following the original procedure and found accuracy fell by roughly 11–14 percentage points across many models, though their ranking stayed similar. Generalising to a slightly different collection process is harder than benchmarks suggest.

Open: a theory that predicts when large networks will generalise, and to which kinds of new situations.

?? What did Zhang and colleagues (2017) show by training networks on random labels?
- Networks cannot learn random labels.
- *Networks can memorise even random labels, so their good generalisation on real data cannot be explained by limited capacity alone.
- Random labels improve accuracy.
- Generalisation theory is complete.
>> Enough capacity to memorise noise, yet good generalisation, is the central puzzle of deep learning theory.

@@ underfitting
say: Underfitting is a model too simple, or trained too little, to capture the pattern, so it does badly everywhere.
mixup: Underfitting is not cured by more data alone. If the model cannot express the pattern, more examples of it will not help; a more capable model or better features will.
real: For years, speech recognisers combined hidden Markov models with fairly simple statistical models of sounds. In 2011, Seide, Li and Yu at Microsoft replaced the sound model with a deep neural network and cut the word error rate on a standard conversational benchmark from about 27% to about 18.5%, a sign the older models had been too limited to capture how speech really varies.

## 1
Imagine trying to draw a winding river using a single straight ruler line. However carefully you place it, it misses most of the bends.

The problem is not your care; it is the ruler. It simply cannot make curves.

That is **underfitting**: the model is too simple to follow the real pattern. It does badly on the examples it learned from and badly on new ones too.

?? A model does poorly on its training examples and equally poorly on new ones. What is the most likely problem?
- It memorised the training data.
- *It is too simple to capture the pattern.
- The new data is wrong.
- It is working perfectly.
>> Poor performance everywhere is the signature of underfitting.

## 2
A [[model]] **underfits** when it cannot capture the real relationship in the [[data]]. Its training error is high, and its test error is similarly high.

Common causes:

- **Too simple a model**: a straight [[line]] for a curved relationship.
- **Missing [[features]]**: predicting house prices without location.
- **Too much restraint**: very strong [[regularisation]].
- **Too little training**: [[gradient-descent]] stopped before it got anywhere.

Underfitting is the opposite failure to [[overfitting]]. One model is too rigid, the other too eager. Good modelling finds the point in between, where the model is flexible enough for the pattern but not so flexible that it chases noise.

?? You are predicting house prices and the model ignores location entirely. Which cause of underfitting is this?
- Too much training.
- *A missing important feature.
- Too many parameters.
- Data leakage.
>> A model cannot learn from information it is never given.

## 3
**How to tell under- from overfitting:**

| | Training error | Validation error | Fix |
|---|---|---|---|
| Underfitting | High | High, close to training | More capacity, better features, train longer, less regularisation |
| Good fit | Low | Low, slightly higher | Ship it, carefully |
| Overfitting | Very low | Much higher | More data, regularisation, simpler model |

**A worked example.** Fuel use against speed is U-shaped: cars are thirsty in slow traffic and at high speed. A straight line through such data has a high error everywhere and misses the shape entirely. Adding a speed-squared feature lets the same linear method draw a U, and the error falls on both training and validation data.

**Learning curves** plot error against the amount of training data. If training and validation errors meet early at a high level, more data will not help: the model is underfitting.

?? Training and validation error both plateau at a high level as you add more data. What should you try?
- Collect much more data.
- *A more flexible model or better features.
- Stronger regularisation.
- Stop training earlier.
>> When both curves meet high, the model, not the data, is the limit.

## 4
```python
import numpy as np
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import learning_curve

for degree in (1, 2, 3):
    m = make_pipeline(PolynomialFeatures(degree), LinearRegression())
    sizes, tr, va = learning_curve(m, X, y, cv=5, scoring="neg_mean_squared_error")
    print(degree, -tr.mean(axis=1)[-1], -va.mean(axis=1)[-1])
```

**Practical checks before blaming the model:**

- **Can it overfit a tiny sample?** A model that cannot drive training error near zero on 50 examples has a bug or far too little capacity. This is a standard sanity check for neural networks.
- **Is training finished?** Look at the [[loss]] curve; if it is still falling, train longer or raise the [[learning-rate]].
- **Are features scaled?** Badly scaled inputs can stall [[gradient-descent]] so it looks like underfitting ([[feature-scaling]]).
- **Is the target even predictable?** Some noise is irreducible; compare with a human or [[baseline]].

?? Why try to overfit a tiny batch of 50 examples when debugging a neural network?
- Small batches are more accurate.
- *If the model cannot fit even 50 examples, there is a bug or a capacity problem, not a data problem.
- It speeds up training.
- To create a test set.
>> Any reasonable model should memorise a handful of examples; failing to do so points to the code.

## 5
**Bias.** In the [[bias-variance]] decomposition, underfitting is high bias: systematic error from assumptions too strong for the problem. The no-free-lunch theorems (Wolpert, 1996) say no assumption suits every problem, so some bias is unavoidable; the art is choosing assumptions that match the world.

**Scale as the cure.** In deep learning, the dominant finding of the last decade is that, given enough data, larger models keep reducing error in predictable ways ([[scaling]], Kaplan and colleagues, 2020; Hoffmann and colleagues, 2022). Many frontier models are deliberately trained in a regime where they still underfit their data: they see most examples only once, so the limit is capacity and compute rather than overfitting.

**Compute-optimal training.** Hoffmann and colleagues showed earlier large models were undertrained for their size, and that a smaller model trained on more tokens did better for the same compute ([[compute-optimal]]).

Open: whether the gains from scale continue, and which kinds of ability remain underfit even in very large models.

?? Why are many large language models said to be trained in an underfitting regime?
- They are too small.
- *They see most training data only about once, so capacity and compute, not memorisation, limit them.
- They use no data.
- They are never evaluated.
>> With a single pass through vast data, overfitting is rarely the binding constraint.

@@ vector
say: A vector is an ordered list of numbers, which you can also picture as an arrow or a point in space.
mixup: A vector is not just any list. The order matters and each position means something, so adding two vectors only makes sense when their positions mean the same things.
real: In 2013, Tomas Mikolov and colleagues at Google showed that word vectors learned from text captured relationships as directions: the vector for "king", minus "man", plus "woman", landed closest to "queen". The same idea of meaning as position now underlies search, recommendations and how language models represent words.

## 1
To describe where a treasure is buried, you might say: "3 steps east, 4 steps north."

Those two numbers, in that order, are a **vector**. You can think of it as an arrow pointing from where you stand to the treasure, or as a dot on a map.

Computers describe almost everything this way. A house becomes [size, rooms, distance]. A colour becomes [red, green, blue]. A word can become a long list of numbers. Once things are vectors, a computer can measure how close they are.

?? A colour is described as [255, 0, 0] for red, green, blue. What colour is it?
- *Pure red.
- Pure green.
- Black.
- White.
>> Full red, no green, no blue.

## 2
A **vector** is an ordered list of numbers, such as $\mathbf{x} = (3, 4)$ or a house described as $(70, 2, 8)$. Each position is a coordinate along one direction.

Three ways to read the same vector:

- **A list** of [[features]] describing one example.
- **A point** in space, where similar things sit close together.
- **An arrow** with a length and a direction.

Basic operations:

- **Add** two vectors position by position: $(1,2) + (3,1) = (4,3)$.
- **Scale** by a number: $2 \times (1,2) = (2,4)$.
- **Length**: $\|(3,4)\| = \sqrt{3^2+4^2} = 5$.
- **Distance** between two points is the length of their difference.

In AI, examples, [[parameters]] and [[gradient|gradients]] are all vectors, which is why linear algebra sits under almost everything.

?? What is the length of the vector (6, 8)?
- 14
- *10
- 48
- 7
>> √(36 + 64) = √100 = 10.

## 3
**The dot product** multiplies matching positions and adds the results:

$$\mathbf{a}\cdot\mathbf{b} = a_1 b_1 + a_2 b_2 + \dots + a_n b_n$$

For $\mathbf{a} = (2, 1, 3)$ and $\mathbf{b} = (1, 0, 2)$: $2 + 0 + 6 = 8$.

It does two jobs:

- **A weighted sum.** A linear model's prediction is the dot product of weights and features: price = $w \cdot x + b$ ([[line]]).
- **A similarity.** $\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta$. Arrows pointing the same way give a large positive value, perpendicular arrows give zero. Dividing by the lengths gives **cosine similarity**, used to compare documents and word meanings.

**A worked similarity.** Two films rated on [action, romance, comedy]: film A (5, 1, 2), film B (4, 0, 3). Dot product 20 + 0 + 6 = 26; lengths ≈ 5.48 and 5; cosine ≈ 0.95. Very similar.

?? What is the dot product of (1, 2, 3) and (4, 0, −1)?
- *1
- 7
- 0
- 12
>> 4 + 0 − 3 = 1.

## 4
```python
import numpy as np
a = np.array([2., 1., 3.]); b = np.array([1., 0., 2.])
a + b, 2 * a, a @ b, np.linalg.norm(a)
cos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
X = np.random.rand(10_000, 3)          # 10,000 houses, each a vector
w = np.array([1.5, 10., -2.])
preds = X @ w                           # 10,000 dot products at once
```

**Why engineers care:**

- **Vectorised code.** Expressing work as operations on whole vectors and [[matrix|matrices]] lets libraries use fast compiled code and parallel hardware ([[arrays]], [[parallelism]]).
- **High dimensions behave strangely.** In hundreds of dimensions most random vectors are nearly perpendicular and distances bunch together, which affects nearest-neighbour search ([[vector-search]]).
- **Precision.** Vectors are stored as floating-point numbers; 32-bit is standard, and 16-bit or 8-bit halves or quarters memory at some cost in accuracy ([[floating-point]], [[quantisation]]).
- **Embeddings.** Learned vectors for words, images or users ([[word-vectors]]) turn similarity search into geometry, the basis of retrieval systems ([[vector-db]]).

?? Why is cosine similarity often preferred to raw dot product for comparing documents?
- It is faster to compute.
- *It ignores vector length, so a long document is not judged more similar just because it has more words.
- Dot products can only be positive.
- Cosine similarity uses less memory.
>> Normalising by length compares direction, which reflects content rather than size.

## 5
**Abstraction.** Mathematicians define a vector space by its operations rather than lists of numbers: anything you can add and scale consistently, including functions and polynomials, is a vector ([[vector-spaces]]). This is why the same tools apply to signals, images and probability distributions.

**Meaning as geometry.** The distributional hypothesis (Harris, 1954; Firth, 1957) holds that words in similar contexts have similar meanings. Word2vec (Mikolov and colleagues, 2013) and GloVe (Pennington and colleagues, 2014) made this concrete; analogies as vector arithmetic were a striking demonstration, though later work showed the effect is partly an artefact of how analogies are evaluated.

**Inside transformers.** Every token becomes a vector of thousands of dimensions that is refined layer by layer ([[attention]]). The **linear representation hypothesis** suggests many concepts correspond to directions in this space, and **superposition** (Elhage and colleagues, 2022) suggests models store more concepts than they have dimensions by using nearly perpendicular directions. These ideas are central to interpretability research ([[circuits]]).

Open: how far meaning really is linear inside large models, and how to find all the directions that matter.

?? What does the idea of superposition suggest about neural network representations?
- Each neuron stores exactly one concept.
- *Models can store more concepts than they have dimensions by using nearly perpendicular directions.
- Vectors in networks have no meaning.
- Superposition only applies to quantum computers.
>> In high dimensions there are many nearly perpendicular directions, allowing many features to share space.

@@ derivative
say: A derivative measures how fast something changes as you nudge its input: the slope at a point.
mixup: A derivative is not the overall change between two far-apart points; that is an average rate. The derivative is the rate at a single point, as the nudge shrinks to nothing.
real: In banking, an option's delta is a derivative: how much the option's price moves for a small move in the underlying share price. Trading desks use delta every day to hedge, buying or selling just enough shares so that small price moves leave the combined position roughly unchanged.

## 1
You are riding a bike over hills. On a flat road, pedalling forward does not change your height. On a steep climb, each metre forward lifts you a lot.

The **derivative** is a measure of that steepness at one spot: how much the height changes for a tiny step forward.

Machines that learn use exactly this. They ask: "if I nudge this setting a tiny bit, does my error go up or down, and by how much?" The answer is a derivative, and it tells them which way to adjust.

?? At the very top of a smooth hill, what is the steepness?
- Very steep upwards.
- Very steep downwards.
- *Zero: it is flat at the top.
- Impossible to say.
>> At a peak, the slope switches from uphill to downhill, passing through flat.

## 2
The **derivative** of a [[function]] $f(x)$ at a point tells you how quickly $f$ changes as $x$ changes there. Geometrically it is the slope of the curve at that point.

It is defined as what happens to the rise over run when the step becomes tiny:

$$f'(x) = \lim_{h\to 0} \frac{f(x+h) - f(x)}{h}$$

Signs and sizes tell you:

- **Positive**: $f$ goes up as $x$ increases.
- **Negative**: $f$ goes down.
- **Zero**: flat, as at a minimum or maximum.
- **Large**: steep, small changes in $x$ matter a lot.

In learning, $f$ is the [[loss]] and $x$ a [[parameters|parameter]]. The derivative says which way to move the parameter to reduce the loss, the foundation of [[gradient-descent]].

?? The derivative of the loss with respect to a parameter is −3. What should you do to reduce the loss?
- Decrease the parameter.
- *Increase the parameter.
- Leave it alone.
- Set it to zero.
>> A negative slope means the loss falls as the parameter increases.

## 3
**A worked example.** $f(x) = x^2$.

Estimate the slope at $x = 3$ with a small step $h = 0.01$:
$(3.01^2 - 3^2)/0.01 = (9.0601 - 9)/0.01 = 6.01$. As $h$ shrinks, this approaches 6.

The rule: the derivative of $x^2$ is $2x$, so at 3 it is exactly 6.

**A few rules cover most of what you need:**

| Function | Derivative |
|---|---|
| $c$ (constant) | $0$ |
| $x^n$ | $n x^{n-1}$ |
| $e^x$ | $e^x$ |
| $\ln x$ | $1/x$ |
| $a\,f + b\,g$ | $a f' + b g'$ |

**The chain rule.** For a function of a function, multiply the derivatives: if $y = (3x+1)^2$, then $dy/dx = 2(3x+1)\times 3$. Networks are long chains of functions, which is why the [[chain-rule]] is the engine of training ([[backprop]]).

?? What is the derivative of f(x) = 5x³?
- 5x²
- *15x²
- 3x²
- 15x³
>> Bring down the power and reduce it by one: 5 × 3x² = 15x².

## 4
**Three ways a computer gets derivatives:**

| Method | How | Trade-off |
|---|---|---|
| Numerical | $(f(x+h)-f(x-h))/2h$ | Simple; slow for many inputs; rounding errors |
| Symbolic | Apply rules to formulas | Exact; expressions can explode in size |
| Automatic differentiation | Apply the chain rule step by step to the actual computation | Exact to machine precision and efficient; what deep learning uses |

```python
import torch
x = torch.tensor(3.0, requires_grad=True)
y = x**2 + 2*x
y.backward()
x.grad            # tensor(8.)  since dy/dx = 2x + 2 = 8 at x = 3
```

**A standard debugging trick**: check automatic derivatives against a numerical estimate on a few inputs (gradient checking). If they disagree, a custom layer has a bug ([[autodiff]]).

**Finite precision bites.** With 16-bit numbers, tiny derivatives can round to zero, which is why mixed-precision training scales the loss up before differentiating ([[mixed-precision]]).

?? Why do deep learning frameworks use automatic differentiation rather than numerical estimates?
- Numerical estimates are always wrong.
- *Automatic differentiation is exact to machine precision and costs about as much as running the computation, regardless of the number of parameters.
- Numerical methods need a GPU.
- Automatic differentiation needs no computation.
>> Numerical estimates need a separate run per parameter; with billions of parameters that is impossible.

## 5
**History.** Newton and Leibniz developed calculus independently in the late seventeenth century; the rigorous limit definition came with Cauchy and Weierstrass in the nineteenth.

**Automatic differentiation.** Reverse-mode automatic differentiation, which computes the derivative of one output with respect to every input in roughly the cost of one extra pass, was described by Linnainmaa (1970) and is the mathematical core of [[backprop]] (popularised for neural networks by Rumelhart, Hinton and Williams, 1986). Baydin and colleagues (2018) survey the field.

**Beyond smooth functions.** Many useful operations are not differentiable everywhere: ReLU has a kink at zero, sorting and rounding have jumps. Practice uses subgradients, straight-through estimators (used in quantisation-aware training) and continuous relaxations. Differentiable programming extends derivatives to physics simulators, renderers and solvers, so whole pipelines can be trained end to end.

**Higher derivatives.** Second derivatives describe curvature ([[hessian]]); they power Newton's method and help explain why some minima generalise better than others ([[loss-landscape]]).

Open: efficient, reliable derivatives through discrete choices, such as tokens in text and actions in programs.

?? Why is reverse-mode automatic differentiation so well suited to training neural networks?
- It works only for small networks.
- *It gives the derivative of one output (the loss) with respect to all parameters for about the cost of one extra pass.
- It avoids the chain rule.
- It needs no memory.
>> One loss, billions of parameters: reverse mode is exactly the right shape.

@@ partial-derivative
say: A partial derivative measures how a result changes when you nudge one input and hold all the others still.
mixup: Holding the others still is the point. A partial derivative does not tell you what happens when several inputs change at once; you need all of them together for that.
real: An option's price depends on several things at once: the share price, its volatility, time and interest rates. Traders track each sensitivity separately as a partial derivative, delta for the share price and vega for volatility, each measured with the other inputs held fixed, and report the full set every day as the option "Greeks".

## 1
A cake's taste depends on sugar and baking time. To learn what sugar does, you bake two cakes that are identical except for one extra spoon of sugar.

Changing just one thing and keeping everything else the same is exactly what a **partial derivative** measures: how much the result changes when you nudge one ingredient only.

A model might have millions of settings. For each one, a partial derivative says how the error would change if only that setting moved a tiny bit.

?? To find out how sugar affects taste, what should you keep the same?
- Nothing.
- *Everything except the amount of sugar.
- Only the baking time.
- The taste.
>> Changing one input at a time isolates its effect.

## 2
When a [[function]] has several inputs, such as $f(x, y)$, a **partial derivative** measures how $f$ changes as one input changes, with the others held fixed. It is written with a curly $\partial$:

$$\frac{\partial f}{\partial x} \quad\text{and}\quad \frac{\partial f}{\partial y}$$

To compute one, treat every other input as a constant and take an ordinary [[derivative]].

**Example.** $f(x,y) = x^2 y + 3y$.

- $\partial f/\partial x = 2xy$ (treat $y$ as a constant).
- $\partial f/\partial y = x^2 + 3$ (treat $x$ as a constant).

In learning, the [[loss]] depends on many [[parameters]]. Each partial derivative tells you how sensitive the loss is to one parameter. Collected together, they form the [[gradient]].

?? For f(x, y) = 3x + 5y, what is ∂f/∂y?
- 3
- *5
- 8
- 5y
>> Treat x as a constant; the derivative of 5y with respect to y is 5.

## 3
**A worked example on a real model.** A house-price line with two features: $\hat y = w_1 \cdot \text{size} + w_2 \cdot \text{rooms} + b$. For one house of size 100, 3 rooms, true price 300, and current $w_1 = 2, w_2 = 10, b = 50$:

Prediction = 200 + 30 + 50 = 280. Error = −20. Squared loss $L = (\hat y - y)^2 = 400$.

Partial derivatives of $L$:

- $\partial L/\partial w_1 = 2(\hat y - y)\cdot\text{size} = 2(-20)(100) = -4000$
- $\partial L/\partial w_2 = 2(-20)(3) = -120$
- $\partial L/\partial b = 2(-20) = -40$

All negative: increasing each would reduce the loss. The size weight has by far the largest partial derivative, because size is a big number; this is one reason unscaled features unbalance training ([[feature-scaling]]).

?? In the example, why is ∂L/∂w₁ so much larger than ∂L/∂w₂?
- w₁ is more important.
- *Size (100) is a much bigger number than rooms (3), so a change in w₁ moves the prediction far more.
- Rooms do not affect price.
- The loss is wrong.
>> The partial derivative scales with the size of the input the weight multiplies.

## 4
**Partial derivatives in matrix form.** For a function with many inputs and one output, partials form the [[gradient]] vector. For many inputs and many outputs, they form the [[jacobian]] matrix: entry $(i,j)$ is $\partial f_i/\partial x_j$. Backpropagation multiplies Jacobians along the network using the [[chain-rule]], without ever storing them in full.

**Multivariable chain rule.** If $L$ depends on $u$ and $v$, which both depend on $w$:

$$\frac{\partial L}{\partial w} = \frac{\partial L}{\partial u}\frac{\partial u}{\partial w} + \frac{\partial L}{\partial v}\frac{\partial v}{\partial w}$$

Effects through every path add up. This is why a weight used in several places in a network collects gradient from each use.

```python
import torch
w = torch.tensor([2., 10., 50.], requires_grad=True)
x = torch.tensor([100., 3., 1.])
loss = (w @ x - 300.) ** 2
loss.backward(); w.grad      # tensor([-4000., -120., -40.])
```

?? A weight is used in two different places in a network. How does its partial derivative combine the two uses?
- Only the first use counts.
- The two are multiplied.
- *The contributions from each path are added together.
- The larger one is kept.
>> The multivariable chain rule sums the effects along every path.

## 5
**Ceteris paribus.** "All else being equal" is the economist's partial derivative. It is also the source of a classic error: a partial derivative describes a model's sensitivity, not what happens in the world when inputs move together. In data where size and rooms are correlated, the coefficient on rooms can even be negative, since adding a room while holding size fixed means smaller rooms.

**Attribution.** Partial derivatives of a model's output with respect to its input pixels or words produce saliency maps, an early tool for explaining predictions (Simonyan and colleagues, 2014). They are noisy and can mislead; integrated gradients (Sundararajan and colleagues, 2017) average them along a path from a reference input to satisfy basic consistency rules ([[explain-predictions]]).

**Sensitivity in finance and science.** The option Greeks, sensitivity analysis in engineering and adjoint methods in weather forecasting all use partial derivatives; weather centres use adjoint models to compute how forecast errors depend on millions of initial conditions at once, the same reverse-mode trick that trains neural networks.

Open: making attribution reliable, so that a partial derivative-based explanation reflects what the model actually relies on.

?? Why can a model's coefficient on "rooms" be negative even though bigger houses with more rooms cost more?
- The model is broken.
- *With size held fixed, adding a room means smaller rooms, which can lower price; the partial effect differs from the overall association.
- Rooms always lower prices.
- Partial derivatives are always negative.
>> Partial effects answer a different question from simple correlations.

@@ gradient
say: The gradient collects every partial derivative into one arrow that points in the direction of steepest increase.
mixup: The gradient points uphill, towards higher loss. Learning steps go the opposite way, which is why it is called gradient descent.
real: When OpenAI trained GPT-3, every training step computed a gradient with about 175 billion entries, one partial derivative per parameter, telling the optimiser how to nudge each of the model's numbers to reduce the error on that batch of text.

## 1
Imagine standing on a hillside in thick fog. You cannot see the top, but you can feel the ground under your feet. One direction slopes up most steeply.

If you pointed an arrow that way, its direction would show "steepest uphill" and its length would show how steep.

That arrow is the **gradient**. A learning machine stands on a "hill" of error, and the gradient tells it which way is uphill, so it can step the other way and go down.

?? You want to get to the bottom of a foggy valley. Which way should you step?
- In the direction of the gradient.
- *Opposite to the gradient.
- Sideways to the gradient.
- Stay where you are.
>> The gradient points uphill; downhill is the opposite.

## 2
The **gradient** of a [[function]] of several inputs is the [[vector]] of all its [[partial-derivative|partial derivatives]]:

$$\nabla f = \left(\frac{\partial f}{\partial x_1}, \frac{\partial f}{\partial x_2}, \dots, \frac{\partial f}{\partial x_n}\right)$$

It has two key properties:

- Its **direction** is the direction in which $f$ increases fastest.
- Its **length** is how fast $f$ increases in that direction.

At a minimum, maximum or flat point, the gradient is the zero vector.

In machine [[learning]], $f$ is the [[loss]] and the inputs are the model's [[parameters]]. The gradient tells you, for every parameter at once, which way and how strongly to adjust it. Stepping against the gradient is [[gradient-descent]].

?? What is the gradient at the lowest point of a smooth bowl?
- It points straight up.
- *The zero vector.
- It points to the edge.
- It has infinite length.
>> At a minimum every partial derivative is zero.

## 3
**A worked example.** $f(x, y) = x^2 + 3y^2$, a bowl stretched along $x$.

$\nabla f = (2x, 6y)$. At the point $(2, 1)$: $\nabla f = (4, 6)$, with length $\sqrt{16+36} \approx 7.2$.

Step against the gradient with step size 0.1: $(2,1) - 0.1(4,6) = (1.6, 0.4)$. The value fell from $4 + 3 = 7$ to $2.56 + 0.48 = 3.04$.

**Contour maps.** Draw lines of equal $f$, like height lines on a map. The gradient always crosses them at right angles. In a round bowl, it points straight at the centre; in a stretched bowl, it does not, which is why plain gradient steps zigzag down narrow valleys ([[feature-scaling]], [[optimisers]]).

?? For f(x, y) = x² + y², what is the gradient at (3, −1)?
- (3, −1)
- *(6, −2)
- (9, 1)
- (2, 2)
>> ∇f = (2x, 2y) = (6, −2).

## 4
**Gradients in practice:**

- **Computed by [[backprop]].** For a network with $n$ parameters, the full gradient costs roughly two to three times one forward pass, whatever $n$ is.
- **Estimated on batches.** Using all the data for each gradient is expensive; a random mini-batch gives a noisy but unbiased estimate ([[sgd]]).
- **Size matters.** Very large gradients destabilise training (exploding gradients); very small ones stall it ([[vanishing]]). **Gradient clipping** rescales any gradient longer than a threshold.
- **Memory.** Storing the gradient needs as much memory as the parameters themselves; optimisers such as Adam keep two more running averages, so training needs several times the memory of inference ([[mixed-precision]]).

```python
loss.backward()                                    # fills p.grad for every parameter
torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
total = torch.sqrt(sum((p.grad**2).sum() for p in model.parameters()))
```

**Monitoring the gradient norm** is a standard health check: spikes often precede loss spikes and divergence ([[loss-spikes]]).

?? What does gradient clipping do?
- Deletes small gradients.
- *Rescales the gradient when its length exceeds a threshold, preventing huge unstable steps.
- Sets all gradients to one.
- Removes parameters.
>> It keeps the direction but caps the step size.

## 5
**Geometry of high-dimensional loss.** In millions of dimensions, points where the gradient is zero are overwhelmingly saddle points rather than local minima (Dauphin and colleagues, 2014): curving up in some directions and down in others. Noise in stochastic gradients helps escape them.

**Gradient noise as a feature.** The noise from mini-batches is thought to bias training towards flatter minima that generalise better (Keskar and colleagues, 2017), linking batch size, [[learning-rate]] and [[generalisation]]. Its scale is summarised by the gradient noise scale (McCandlish and colleagues, 2018), which predicts the largest useful batch size.

**Beyond the gradient.** Natural gradient methods (Amari, 1998) measure steepness in the geometry of the model's predictions rather than its raw parameters; second-order and preconditioned methods such as Shampoo and its successors reshape the gradient using curvature ([[hessian]]). Recent optimisers such as Muon orthogonalise the update matrix for each layer.

**Gradient-free learning.** Evolution strategies and zeroth-order methods estimate useful directions from function values alone, useful where derivatives are unavailable ([[genetic]]).

Open: which optimiser geometry best matches the structure of large networks, a question that affects the cost of every training run.

?? In very high-dimensional loss surfaces, what are most points with zero gradient?
- Global minima.
- Local minima.
- *Saddle points.
- Maxima.
>> With many directions, it is far more likely that some curve up and some down.

@@ gradient-descent
say: Gradient descent learns by repeatedly taking a small step downhill on the loss, in the direction opposite the gradient.
mixup: Gradient descent does not jump to the best answer. It creeps there step by step, and can stall, overshoot or settle in a dip that is not the lowest.
toy: descent
real: Almost every modern AI model, from image classifiers to large language models, is trained by a variant of gradient descent. GPT-3's largest model was trained on about 300 billion tokens in batches of about 3.2 million tokens, which works out to on the order of 100,000 downhill steps, each nudging all 175 billion parameters at once.

## 1
You are on a hillside at night with a torch that lights only the ground at your feet. Somewhere below is the bottom of the valley, and you want to get there.

You cannot see the valley, so you cannot walk straight to it. But you can feel which way the ground tilts under your boots. So you take one small step in the steepest downhill direction, stop, feel the slope again, and take another. Step by step, the ground grows flatter, until it feels level and you stop.

That is **gradient descent**. The hillside is how wrong a model is. Each step changes the model a little so that it is a little less wrong. Nearly every AI system you have heard of learned this way, from photo apps to chatbots, by taking many thousands of these small steps, often millions.

Two things can go wrong on the hill, and both matter later. Take steps that are too small and you will still be walking at dawn. Take steps that are too big and you leap clean over the valley floor and land on the far slope, perhaps higher than where you started. The whole art of gradient descent is choosing the size of the step.

?? Why take small steps rather than one giant leap?
- Big steps are not allowed.
- *The slope only tells you about the ground nearby; a giant leap could overshoot the valley.
- Small steps reach the top faster.
- The torch only works on small steps.
>> The gradient is local information, so a big jump can land somewhere worse.

## 2
**Gradient descent** is the method most models use to [[fitting|fit]] their [[parameters]]. It repeats one rule:

$$\theta \leftarrow \theta - \eta\, \nabla L(\theta)$$

In words: look at the [[gradient]] of the [[loss]], which points uphill; step the other way; make the step $\eta$ times as long. Here $\theta$ stands for all the parameters at once and $\eta$ is the [[learning-rate]]. The gradient has one number for each parameter, so every parameter moves at once, each by its own amount, in the direction that lowers the loss fastest from where you stand.

The torch is the important part of the picture. The gradient describes the slope only at the current point. It says nothing about the valley as a whole, which is why the method moves in small steps and checks again.

Watch for the *straight-to-the-bottom mistake*: the idea that gradient descent works out the answer. It does not solve anything. It only follows the local slope, so where it ends depends on where it starts and how it steps. Three things can go wrong:

- **Steps too big**: the loss bounces about or blows up.
- **Steps too small**: progress is painfully slow.
- **A bumpy landscape**: it can settle in a dip that is not the lowest point, or crawl across a long flat plateau.

Why it matters: gradients can be computed for models of any size by [[backprop|backpropagation]], at about the cost of running the model a few times. So one simple rule scales from fitting a straight [[line]] with two numbers to training models with hundreds of billions of them. *The gradient tells you which way is down. The learning rate decides how much you trust it.*

?? In the update rule, why is the gradient subtracted rather than added?
- To make the parameters smaller.
- *The gradient points uphill, and we want the loss to go down.
- Adding is slower.
- It is a convention with no effect.
>> Subtracting steps downhill, so the loss falls.

## 3
**A walk you can do by hand.** Fit the line $\hat y = wx$ to three points, $(1, 2)$, $(2, 4)$ and $(3, 6)$. The right answer is $w = 2$. The loss is the mean squared error ([[mse]]):

$$L(w) = \tfrac{1}{3}\left[(w - 2)^2 + (2w - 4)^2 + (3w - 6)^2\right] = \tfrac{14}{3}(w - 2)^2$$

so its slope is $\frac{dL}{dw} = \frac{28}{3}(w - 2) \approx 9.33\,(w - 2)$.

Start in the dark at $w = 0$ with $\eta = 0.1$:

| Step | w | Slope | Loss |
|---|---|---|---|
| 0 | 0.000 | −18.67 | 18.67 |
| 1 | 1.867 | −1.24 | 0.083 |
| 2 | 1.991 | −0.083 | 0.0004 |
| 3 | 1.999 | −0.006 | 0.000002 |

Three steps and it is there. Now look at why. Each step changes the distance from the answer by a fixed factor: $1 - 9.33\eta$.

- With $\eta = 0.1$ the factor is $0.067$: the gap shrinks fifteenfold each step.
- With $\eta = 0.2$ it is $-0.87$: the sign flips, so $w$ jumps to 3.73, back to 0.50, to 3.30, to 0.87, bouncing from slope to slope and closing in only slowly.
- With $\eta = 0.25$ it is $-1.33$: each bounce lands further out, at 4.67, then −1.56, then 6.74. Training diverges.

**The edge of the cliff.** The factor stays between −1 and 1 only while $\eta < 2 / 9.33 \approx 0.214$. The number 9.33 is the curvature of this valley, how sharply its sides bend ([[hessian]]). Steeper valleys need smaller steps. For a valley shaped like this one, a parabola, the safe limit is exactly 2 divided by the curvature; for curved landscapes it holds near the bottom. Remember that limit: it comes back at the frontier.

**Three ways to measure the slope.** **Batch**: use all the data for each step; accurate, slow. **Stochastic** ([[sgd]]): use one example; noisy but cheap. **Mini-batch**: use a few dozen to a few million examples; the standard compromise, and a perfect fit for parallel hardware ([[gpu]]).

?? For this valley, which learning rate would make training diverge?
- 0.05
- 0.1
- 0.2
- *0.3
>> The safe limit is about 0.214. At 0.3 the factor is $1 - 9.33 \times 0.3 = -1.8$, so each bounce lands further out.

## 4
```python
import numpy as np
x = np.array([1., 2., 3.]); y = 2 * x
w, lr = 0.0, 0.1
for step in range(20):
    grad = 2 * np.mean((w * x - y) * x)
    w -= lr * grad

# The same loop in PyTorch, as used for real models
import torch
model = torch.nn.Linear(10, 1)
opt = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.1)
for xb, yb in loader:
    opt.zero_grad()
    loss = torch.nn.functional.mse_loss(model(xb), yb)
    loss.backward()             # compute the gradient
    opt.step()                  # take the step
```

**What real training adds** ([[optimisers]]), each a fix for one way the walk goes wrong:

- **Momentum** fixes zigzags. In a long narrow valley the slope points mostly across the valley, not along it, so plain steps bounce from side to side. Keeping a running average of recent gradients, like a heavy ball rolling, cancels the side-to-side part and builds speed along the floor.
- **Adaptive steps** fix uneven slopes. Adam and AdamW keep, for every parameter, a running average of its gradient and of its squared gradient, and divide one by the square root of the other. Parameters with steady, small gradients get relatively bigger steps; jumpy ones get smaller steps. The usual settings average over roughly the last 10 and the last 1,000 steps.
- **Schedules** fix the start and the end. Training often begins with a short warm-up, raising the learning rate from near zero while the optimiser's averages settle, then lowers it slowly so the final steps can settle into the valley floor ([[learning-rate]]).
- **Stopping** fixes going too far: watch the loss on held-back data and keep the model from its best point ([[early-stopping]]).

**The trade-offs.** Bigger batches give cleaner slopes and use hardware well, but past a point they buy little: the noise of small batches can even help, by shaking the model out of sharp, narrow dips. Larger learning rates train faster but sit closer to the edge from the hand example. AdamW stores two extra numbers for every parameter, so the optimiser alone can need twice the memory of the model's weights.

?? What does momentum add to plain gradient descent?
- Random noise.
- *A running average of past gradients, which smooths zigzags and speeds progress along consistent directions.
- A second loss function.
- More parameters to the model.
>> Like a rolling ball, it builds speed in directions the gradient keeps pointing.

## 5
**1847: Cauchy.** Augustin-Louis Cauchy proposed stepping downhill to solve systems of equations in astronomy. The rule on this page is his, almost unchanged.

**1951: noise is allowed.** Robbins and Monro showed that steps based on noisy measurements still reach the answer, if the steps shrink at the right rate. That was the early theory behind using one example or a small batch at a time, which is how models now train on billions of examples ([[sgd]]).

**1964 and 1983: faster walking.** Polyak introduced momentum, the heavy ball. Nesterov found a variant that looks a step ahead and proved it reaches the bottom of smooth bowl-shaped valleys as fast as any method that uses only gradients can.

**2014: Adam.** Kingma and Ba combined momentum with per-parameter step sizes. Loshchilov and Hutter's AdamW (2017) fixed how it handles weight decay, and AdamW became the default for training large language models.

**Why does it work at all?** For bowl-shaped problems ([[convexity]]) gradient descent provably finds the lowest point. A neural network's landscape is nothing like a bowl, yet the method reliably finds good solutions. Proposed reasons include the sheer number of parameters, which seems to leave many good valleys joined by low paths, and the simple behaviour of very wide networks studied through the neural tangent kernel (Jacot and colleagues, 2018). None of these is a full explanation.

**2021: living on the edge.** Remember the safe limit from the hand example: the curvature must stay below $2/\eta$. Cohen and colleagues found that real networks trained with full batches drive their curvature up until it reaches that limit, then hover at or just above it, bouncing at the edge instead of settling safely below it. Classical theory said this should fail. It does not, and why is still being worked out.

Open: why such a simple local rule finds solutions that generalise so well in such complicated landscapes, and whether better optimisers can cut the cost of training large models substantially.

?? What did Cohen and colleagues find about the curvature during real training?
- It falls to zero.
- *It rises until it sits near the stability limit of 2 divided by the learning rate, and hovers there.
- It doubles every step.
- It does not depend on the learning rate.
>> They called this the edge of stability: training sits right at the limit that classical analysis said to avoid.

@@ learning-rate
say: The learning rate sets how big each downhill step is: too big and training blows up, too small and it crawls.
mixup: A higher learning rate does not mean the model learns more. Past a point it makes training unstable and the model learns less, or nothing.
toy: descent
real: The deep learning library defaults for the Adam optimiser use a learning rate of 0.001, but large models need far smaller steps: the GPT-3 paper reports a peak learning rate of 0.00006 for its 175-billion-parameter model, with a warm-up at the start and a gradual decay over training. Getting this one number wrong can waste an entire training run.

## 1
Walking down a dark hill, you choose how long your strides are.

Tiny shuffles are safe, but it will take all night. Giant leaps are fast, but you might jump right over the bottom and land up the other side, or worse, tumble further up.

The **learning rate** is the length of the stride. It is one of the most important dials in all of AI, and choosing it well often decides whether a model learns at all.

?? What is the risk of taking huge strides down a valley?
- Arriving too slowly.
- *Jumping past the bottom and climbing the other side.
- Falling asleep.
- There is no risk.
>> Overshooting is the classic sign of a learning rate that is too high.

## 2
The **learning rate**, written $\eta$, multiplies the [[gradient]] in each [[gradient-descent]] step:

$$\theta \leftarrow \theta - \eta\,\nabla L$$

It is a **hyperparameter**: a setting chosen by you, not learned by the model ([[hyperparameters]]).

- **Too large**: the [[loss]] jumps around, rises, or becomes "NaN" (not a number) as values overflow.
- **Too small**: the loss falls very slowly and training may stop before reaching a good model, which looks like [[underfitting]].
- **About right**: the loss falls quickly at first, then steadily.

Because the best value depends on the model, the data and the optimiser, it is usually found by trying several values spaced by factors of about 3 or 10 (0.1, 0.03, 0.01, …) and comparing [[validation-set|validation]] loss.

?? Training loss suddenly becomes "NaN". What is the most likely cause?
- The learning rate is too small.
- *The learning rate is too large, so values blew up.
- The data is too clean.
- The model has converged.
>> Huge steps can push values beyond what numbers can represent.

## 3
**Why there is a limit.** For a simple bowl-shaped loss with steepness (curvature) $c$, gradient descent is stable only if $\eta < 2/c$. Beyond that, each step overshoots by more than it corrects.

**A worked example.** Loss $L(w) = 5w^2$, so the gradient is $10w$ and $c = 10$. Limit: $\eta < 0.2$.

| η | Step multiplies w by | Result from w = 1 |
|---|---|---|
| 0.01 | 0.9 | Slow, steady shrink |
| 0.1 | 0 | Lands on 0 in one step |
| 0.15 | −0.5 | Bounces, but converges |
| 0.25 | −1.5 | Bounces further each time: diverges |

**Different directions, different curvatures.** In a stretched valley, one direction is steep and one shallow. The steep one caps the learning rate, so progress along the shallow one is slow. Scaling features, momentum and adaptive optimisers all ease this ([[feature-scaling]], [[optimisers]]).

?? For L(w) = 5w², each step multiplies w by (1 − 10η). What learning rate reaches the minimum in one step?
- 0.01
- *0.1
- 0.2
- 1
>> 1 − 10 × 0.1 = 0, so w jumps straight to 0.

## 4
**Schedules used in practice:**

- **Warm-up**: start very small and ramp up over the first few hundred or thousand steps, which stabilises the early, chaotic phase, especially with Adam and transformers.
- **Decay**: reduce the rate later in training to settle into a minimum: step decay, cosine decay, or linear decay to near zero.
- **Warm-up, stable, decay**: hold a constant rate for most of training and decay only at the end, convenient when you do not know the final length in advance.

```python
import torch
opt = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.1)
sched = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=3e-4, total_steps=10_000,
                                             pct_start=0.05, anneal_strategy="cos")
for step in range(10_000):
    ...; opt.step(); sched.step()
```

**Finding a good value fast.** The learning-rate range test (Smith, 2017) raises the rate exponentially over a short run and plots loss; pick a value somewhat below where loss starts to climb.

**Batch size and learning rate interact.** Larger batches give less noisy gradients and often tolerate larger rates; a common rule of thumb scales the rate with batch size up to a limit (Goyal and colleagues, 2017).

?? Why do transformer training runs usually begin with a learning-rate warm-up?
- To save electricity.
- *Early training is unstable, and adaptive optimisers' statistics are unreliable at first, so small initial steps prevent divergence.
- The data loads slowly.
- Warm-up increases the final learning rate.
>> Starting gently avoids huge, poorly informed steps in the first moments of training.

## 5
**Theory.** Robbins and Monro (1951) showed stochastic gradient descent converges if step sizes shrink so that their sum is infinite but the sum of their squares is finite, the formal reason schedules decay. Classical analysis ties the stable learning rate to the largest curvature; the edge-of-stability findings (Cohen and colleagues, 2021) show training adapts the curvature to the learning rate instead.

**Transfer across scale.** Tuning the learning rate for every model size is expensive. Maximal update parameterisation (μP; Yang and colleagues, 2022) rescales initialisation and per-layer learning rates so that the best hyperparameters found on a small model transfer to a much larger one, cutting tuning costs for large runs.

**Schedule-free and learning-rate-free methods.** Recent work (for example Defazio and colleagues, 2024) removes the need to specify a decay schedule by averaging iterates, and methods such as D-Adaptation estimate the step size online.

**Learning rate and generalisation.** Large initial learning rates and the noise they bring appear to steer training towards flatter, better-generalising solutions (Li, Wei and Ma, 2019), so the learning rate shapes not just speed but what the model learns.

Open: a principled way to set learning rates for any architecture and scale without trial and error.

?? What does maximal update parameterisation (μP) make possible?
- Training without a learning rate.
- *Transferring the best learning rate found on a small model to a much larger one.
- Using integer learning rates.
- Training only the last layer.
>> Scaling the parameterisation correctly keeps the optimal hyperparameters stable as width grows.

@@ supervised
say: Supervised learning learns from examples that come with the right answer attached, so it can predict answers for new ones.
mixup: "Supervised" does not mean a person watches the machine learn. It means each training example has a label, usually provided by people or recorded from real outcomes.
real: ImageNet, built by Fei-Fei Li's team from 2007, labelled over 14 million images using crowd workers on Amazon Mechanical Turk. Its competition subset, 1.2 million labelled images across 1,000 categories, became the test bed where in 2012 the AlexNet network cut the top-5 error rate to about 15%, against about 26% for the runner-up, setting off the deep learning boom.

## 1
A child learns animals with picture cards. Each card shows a picture and the name underneath: "cat", "dog", "horse". After many cards, the child can name an animal they have never seen before.

That is **supervised learning**: learning from examples where the answer is given. The computer sees many examples with their correct answers, and learns to give the right answer for new ones.

Spam filters, house-price predictors and photo tagging all learned this way.

?? What makes learning "supervised"?
- A teacher watches the computer.
- *Each example comes with its correct answer.
- The computer has no examples.
- The computer invents the answers.
>> Labelled examples are the defining feature.

## 2
In **supervised learning**, each training example is a pair: an input $x$ (the [[features]]) and a target $y$ (the label, the right answer). The goal is to learn a [[function]] that maps inputs to targets well on new examples ([[generalisation]]).

Two main kinds:

- **[[regression]]**: the target is a number, such as a price or a temperature.
- **[[classification]]**: the target is a category, such as spam or not spam, or which of 1,000 objects is in a photo.

The recipe is always the same: choose a [[model]], choose a [[loss]] that measures how far predictions are from the labels, and adjust the [[parameters]] to reduce it, usually by [[gradient-descent]].

The hard part is often the [[labels]] themselves: they cost money and time, can be wrong, and carry the judgements of whoever made them.

?? Predicting tomorrow's maximum temperature from today's weather is which kind of supervised learning?
- Classification.
- *Regression.
- Unsupervised learning.
- Reinforcement learning.
>> The target is a number on a continuous scale.

## 3
**Where labels come from:**

| Source | Example | Watch out for |
|---|---|---|
| Recorded outcomes | Did the customer repay? Did the patient return? | Delay; only observed for decisions taken |
| Human annotation | Crowd workers tag images | Cost, disagreement, errors ([[label-noise]]) |
| Expert judgement | Radiologists mark scans | Very expensive; experts disagree too |
| Behaviour | Clicks, purchases | Signals of interest, not truth |

**A selection trap.** A bank trains a loan model on past applicants. Repayment labels exist only for people who were approved; those rejected never got the chance. The model learns from a filtered world and may be wrong exactly about the people it now has to judge ([[selection-bias]]).

**Compared with other kinds of learning:** [[unsupervised]] learning finds structure without labels; [[reinforcement]] learning learns from rewards for actions over time. Many modern systems combine them, for example pretraining without labels and then fine-tuning with a smaller labelled set.

?? Why can a loan model trained on past approved applicants be biased?
- Approved applicants have no data.
- *Outcomes are only known for people who were approved, so rejected kinds of applicants are missing from the labels.
- Banks never record repayments.
- Loans are always repaid.
>> The labelling process itself filtered who appears in the data.

## 4
```python
from sklearn.model_selection import train_test_split
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import classification_report

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=0)
clf = HistGradientBoostingClassifier().fit(X_tr, y_tr)
print(classification_report(y_te, clf.predict(X_te)))
```

**What practitioners worry about:**

- **Label quality** beats label quantity beyond a point. Audit samples, measure agreement between annotators, and write clear labelling guidelines.
- **Class imbalance**: rare classes need stratified splits and metrics beyond accuracy ([[precision-recall]], [[confusion-matrix]]).
- **Label leakage**: features recorded after the outcome, such as "account closed date" when predicting churn ([[leakage]]).
- **Label definitions drift**: a change in how fraud is defined or recorded changes what the model is learning ([[drift]]).
- **Cost of labels**: active learning picks the most informative examples to label; weak supervision combines noisy rules into labels ([[few-labels]]).

?? You are predicting customer churn, and one feature is "date account was closed". What is the problem?
- Dates cannot be features.
- *It is only known after the customer has churned, so it leaks the answer and will not be available at prediction time.
- It is too noisy.
- It has missing values.
>> Features must be available at the moment the prediction is made.

## 5
**Foundations.** Statistical learning theory frames supervised learning as minimising expected loss over an unknown distribution from finite samples (Vapnik, 1995), with guarantees depending on capacity and sample size ([[generalisation]]).

**The ImageNet era.** Large labelled datasets (ImageNet; Deng and colleagues, 2009) plus GPUs made deep supervised learning dominant from 2012. Label errors in benchmarks are common: Northcutt and colleagues (2021) estimated an average of at least 3% across ten popular test sets, enough to change model rankings.

**Beyond hand labels.** Self-supervised learning creates labels from the data itself, such as predicting the next word or a masked patch of an image. Language model pretraining is technically supervised learning on labels the text provides for free, which removed the labelling bottleneck and enabled training on trillions of tokens ([[pretraining]]). Human labels remain central later, in instruction tuning and preference learning ([[rlhf]]).

**Learning from disagreement.** Instead of a single "correct" label, newer work keeps the distribution of annotators' answers, treating disagreement as information about genuinely ambiguous cases.

Open: how to supervise models on tasks where people cannot easily judge the right answer, known as scalable oversight ([[oversight]]).

?? Why is next-word prediction described as self-supervised?
- No data is needed.
- *The labels (the next words) come from the text itself rather than from human annotators.
- People check every prediction.
- It uses reinforcement rewards.
>> The data supplies its own targets, removing the labelling bottleneck.
