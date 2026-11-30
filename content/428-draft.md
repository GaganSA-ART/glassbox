@@ monte-carlo
say: Monte Carlo estimates answers that are hard to calculate by drawing many random samples from a distribution and averaging what you see.
mixup: Monte Carlo is not "guessing". Randomness is used on purpose, and the error shrinks in a known way: to halve it, you need about four times as many samples, no matter how complicated the problem is.
real: In the 1940s at Los Alamos, the mathematician Stanislaw Ulam, thinking about the card game solitaire, realised it might be quicker to estimate the chance of winning by playing many random games than by working it out exactly. John von Neumann and others turned the idea into computer simulations of how neutrons move through material for the Manhattan Project. The method was named after the Monte Carlo casino, and Metropolis and Ulam published a paper describing it in 1949.

## 1
How would you find the area of an odd-shaped pond on a map? One way is to measure and calculate, which is hard for a wiggly outline. Another is to put the map on the floor inside a square of known size, stand back, and throw 1,000 pebbles at the square at random. Count how many land in the pond. If 300 of the 1,000 pebbles land in the pond, the pond covers about 30% of the square.

You never needed a formula for the shape. You only needed to be able to ask, for each pebble, "did it land in the pond?"

Throw more pebbles and your estimate gets steadier. This is **Monte Carlo**: when a question is too hard to work out exactly, ask it many times with random inputs, and average the answers.

?? You throw 500 pebbles at a square with a pond in it, and 100 land in the pond. What do you estimate?
- The pond fills about 5% of the square.
- *The pond fills about 20% of the square.
- The pond fills about 50% of the square.
- The pond has an area of 100.
>> 100 of 500 is 20%, so the pond covers about a fifth of the square.

## 2
**Monte Carlo** estimates a quantity by sampling. If you want the average value of some quantity $f(X)$ where $X$ is random, draw many samples $x_1, \dots, x_N$ from the [[distribution]] of $X$ and average:

$$\mathbb{E}[f(X)] \approx \frac{1}{N}\sum_{i=1}^{N} f(x_i)$$

This works because of the law of large numbers: sample averages settle on the true average as the sample grows. And because [[probability]] of an event is just the average of "did it happen?" (1 or 0), the same recipe gives probabilities.

**Where you meet it.** Banks estimate the risk of losses by simulating thousands of possible market paths. Weather centres run many forecasts from slightly different starting points. Game-playing programs judge a move by playing out many random games ([[mcts]]). Physicists use it to follow particles.

**Why it is so useful.** The error of an estimate shrinks like $1/\sqrt{N}$ whatever the number of dimensions. Exact methods such as adding up on a grid collapse as dimensions grow ([[curse-dim]]), while Monte Carlo keeps working.

**What it is not.** It is not an exact answer, and it is not a guess: each run gives a slightly different estimate, and the spread of those estimates is something you can measure ([[sampling-distribution]]). It also needs a way to sample from the distribution, which is often the hard part ([[mcmc]]).

**How to think about it.** Replace a hard calculation with a simulation. That joins [[distribution]] (what you sample from), [[sampling-distribution]] (how much to trust the average), and the methods built on top: [[bootstrap]], [[permutation-test]] and [[mcmc]].

?? How does the error of a Monte Carlo estimate change as you take four times as many samples?
- It becomes four times smaller.
- It stays the same.
- *It roughly halves.
- It doubles.
>> The error falls like 1 divided by the square root of the number of samples; four times as many gives half the error.

## 3
**Estimating $\pi$ with darts.** Throw darts at random into the unit square, from $(0,0)$ to $(1,1)$. A dart lands inside the quarter-circle of radius 1 if $x^2 + y^2 \le 1$. That quarter-circle has area $\pi/4$, and the square has area 1, so

$$\pi \approx 4 \times \frac{\text{darts inside}}{\text{darts thrown}}.$$

Five darts by hand:

| Dart | $(x, y)$ | $x^2 + y^2$ | Inside? |
|---|---|---|---|
| 1 | (0.2, 0.9) | 0.85 | yes |
| 2 | (0.8, 0.7) | 1.13 | no |
| 3 | (0.5, 0.5) | 0.50 | yes |
| 4 | (0.9, 0.1) | 0.82 | yes |
| 5 | (0.6, 0.9) | 1.17 | no |

Three of five are inside, so the estimate is $4 \times 3/5 = 2.4$. Poor, but with five darts that is expected.

**How good does it get?** The fraction inside has a standard error of $\sqrt{p(1-p)/N}$ with $p = \pi/4 \approx 0.785$. For $N = 1{,}000$: $\sqrt{0.785 \times 0.215/1000} \approx 0.013$. Multiplying by 4, the error in $\pi$ is about $0.05$, so you expect $3.14 \pm 0.1$ at the usual two-standard-error range. For one more correct digit you need about 100 times as many darts.

**The same recipe works for risk.** To estimate the chance a portfolio loses more than 5% in a month, simulate 10,000 months from a model, count how many lose more than 5%, and divide.

?? With N darts the error of the pi estimate is roughly 1.6 divided by the square root of N. Roughly how many darts give an error of about 0.016?
- 100
- 1,000
- *10,000
- 1,000,000
>> To make the error ten times smaller than at N = 100 (about 0.16), you need 100 times more darts: 10,000.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)
N = 1_000_000
x, y = rng.random(N), rng.random(N)
inside = (x**2 + y**2) <= 1
est = 4 * inside.mean()
se = 4 * inside.std(ddof=1) / np.sqrt(N)
print(est, "+/-", 2 * se)              # about 3.14 +/- 0.003
```

Always report the standard error with the estimate. It comes from the same samples at no extra cost.

**Making it better.** Plain Monte Carlo can be wasteful. Variance-reduction methods get the same accuracy with fewer samples:

- **Importance sampling**: draw from a distribution that favours the important region, and correct each sample with a weight $p(x)/q(x)$. It helps with rare events, but it is dangerous if the weights have huge variance.
- **Control variates**: subtract a related quantity whose average you know exactly.
- **Antithetic sampling**: use pairs of negatively linked samples so errors cancel.
- **Quasi-Monte Carlo**: use evenly spread low-discrepancy sequences (such as Sobol) instead of pure randomness; often much better in moderate dimensions.

**Typical uses in ML.**

- Estimating expectations in training: the minibatch gradient is a Monte Carlo estimate of the full gradient ([[sgd]]).
- Policy-gradient methods estimate expected reward from sampled episodes ([[policy-gradient]]).
- Sampling a token from a language model's output distribution ([[sampling]]).
- Posterior inference via [[mcmc]].

**Failure modes.** A bad random-number seed practice (same seed in every worker); too few samples for rare events; heavy tails that make the variance infinite; and samples that are not independent, which makes the stated error too small.

?? Why can importance sampling be dangerous?
- It uses no random numbers.
- *If a few samples get huge weights, the estimate has very high variance.
- It always gives the wrong average.
- It needs a GPU.
>> A rare sample carrying an enormous weight can dominate the average and make the estimate unstable.

## 5
**Where it came from.** Metropolis and Ulam (1949) described the method; Metropolis and colleagues (1953) introduced the sampling algorithm that became the base of [[mcmc]], and Hastings (1970) generalised it.

**Search and games.** Kocsis and Szepesvari (2006) and Coulom (2006) combined random playouts with a rule for choosing which branches to explore, giving Monte Carlo tree search ([[mcts]]). Silver and colleagues (2016) joined it to neural networks in AlphaGo, which beat a top professional at Go, and AlphaZero (2017) learned chess, shogi and Go from self-play.

**Sampling to learn.** Training a network on mini-batches is Monte Carlo estimation of the gradient. Gradients through random choices are the problem: the score-function (REINFORCE) estimator (Williams, 1992) gives an unbiased but noisy answer, and the reparameterisation trick of Kingma and Welling (2013) gives a lower-variance one for continuous variables ([[vae]]).

**Sequential methods.** Particle filters, a form of sequential Monte Carlo, track a hidden state over time by carrying a cloud of weighted samples ([[hmm]], [[kalman]]).

**Open questions.** Cheaper estimates when each sample costs a huge neural-network run; sampling in very high dimensions where good proposals are hard to design; and extracting reliable error bars from very expensive simulations, such as climate and materials models. Quantum computers are expected to speed up some Monte Carlo estimates, though how much in practice is not yet clear ([[quantum-advantage]]).

?? What did the reparameterisation trick of Kingma and Welling (2013) provide?
- A way to avoid randomness entirely.
- *A lower-variance way to pass gradients through random sampling of continuous variables.
- A method to make the dataset smaller.
- A new programming language.
>> Writing the sample as a fixed function of noise lets gradients flow through the random step.

@@ sampling-distribution
say: A number computed from a sample, such as an average or an accuracy, would come out differently with a different sample, and the spread of those possible values, the standard error, tells you how far to trust it.
mixup: Standard error is not standard deviation. Standard deviation describes how spread out individual data points are; standard error describes how uncertain a summary of them, such as the average, is. Collecting more data does not change the first but shrinks the second.
real: In 2024 Evan Miller published "Adding Error Bars to Evals", arguing that scores on language-model benchmarks should be reported with standard errors, as scientific results are. He also pointed out that test questions often come in clusters, for example several questions about the same passage, which makes the true uncertainty larger than a naive calculation suggests, and that comparing two models on the same questions should use the paired differences.

## 1
Imagine a huge jar of 100,000 beans, some red and some white. You want to know the share that are red, but you can only scoop out a handful. Scoop 50 beans and 22 are red: 44%. Put them back, shake and scoop again: 18 red, 36%. Again: 25 red, 50%.

Every scoop gives a slightly different answer, even though the jar never changed. The answers wobble around the true share. If you scooped a bigger handful, say 500 beans, the wobble would be smaller: the answers would cluster much more tightly.

**Standard error** is the size of that wobble. It answers a practical question: if I did this whole experiment again with a fresh sample, how different might my answer be? A small wobble means you can trust your number. A large one means your number is partly luck.

?? You scoop 50 beans, then scoop 500 beans, each time to estimate the share of red beans. Which estimate usually wobbles less from scoop to scoop?
- The 50-bean scoop.
- *The 500-bean scoop.
- They wobble equally.
- Neither wobbles.
>> Bigger samples give averages that vary less from sample to sample.

## 2
A **statistic** is any number computed from a sample: an average, a percentage, a correlation, a model's accuracy on a test set. Because the sample is random, the statistic is random too. Its **sampling distribution** is the spread of values you would see if you repeated the whole sampling again and again. The **standard error** is the standard deviation of that spread.

For an average of $n$ independent observations with spread $\sigma$:

$$\text{SE} = \frac{\sigma}{\sqrt{n}}.$$

For a proportion $p$ (such as accuracy): $\text{SE} = \sqrt{p(1-p)/n}$.

**Where you meet it.** Opinion polls report a "margin of error", which is about two standard errors. Good benchmark tables and A/B test reports show one next to every score.

**What it is not.** It is not the spread of the data, and it does not measure bias. A badly chosen sample can have a tiny standard error and still be wrong ([[selection-bias]]). It also assumes your observations are independent ([[independence]]).

**Why the square root matters.** To halve the standard error you need four times the data. Gains slow down quickly, which is why very large test sets give only slowly shrinking error bars.

**How to think about it.** A single measurement is one draw from a cloud of possible measurements; the standard error is the width of the cloud. This is where the [[clt|central limit theorem]] comes in: it says that cloud is a bell curve, so two standard errors on each side catch about 95%. That in turn gives you [[confidence-intervals]], [[hypothesis-tests]], and the [[bootstrap]] way of estimating the width without a formula.

?? A test set is made four times bigger. What happens to the standard error of the accuracy, roughly?
- It becomes four times bigger.
- It stays the same.
- *It halves.
- It falls to a quarter.
>> The standard error falls with the square root of the sample size, and the square root of 4 is 2.

## 3
**A benchmark score, by hand.** A model answers 350 of 500 questions correctly: accuracy $p = 0.70$.

$$\text{SE} = \sqrt{\frac{0.70 \times 0.30}{500}} = \sqrt{0.00042} \approx 0.0205.$$

So the accuracy is $70\% \pm 2$ points, one standard error. About 95% of the time the true accuracy lies within two standard errors: 66% to 74%.

**How much does the test size matter?** Same accuracy, different test sizes:

| Questions $n$ | Standard error | Two standard errors |
|---|---|---|
| 100 | 4.6 points | about 9 points |
| 500 | 2.0 points | about 4 points |
| 2,000 | 1.0 point | about 2 points |
| 10,000 | 0.46 points | about 1 point |

To pin accuracy down to $\pm 1$ point (two standard errors, so $\text{SE} = 0.5$ points $= 0.005$) you need $n = 0.21 / 0.005^2 = 8{,}400$ questions.

**Two models, one test set.** If model A scores 70% and model B scores 72% on the same 500 questions, the gap of 2 points is about one standard error of either score alone. That alone says nothing. But the models face the same questions, so many of their errors overlap; what counts is the standard error of the *difference* in their per-question results, which is usually smaller than a naive guess ([[hypothesis-tests]]).

?? A model gets 80% on 400 test questions. About what is the standard error of that accuracy?
- 0.2 points
- *2 points
- 8 points
- 20 points
>> The standard error is the square root of (0.8 × 0.2 / 400) = 0.02, which is 2 points.

## 4
```python
import numpy as np

correct = np.array([...])                       # 1 if the model got question i right, else 0
p = correct.mean()
se = np.sqrt(p * (1 - p) / len(correct))        # SE of an accuracy
print(f"{p:.3f} +/- {1.96 * se:.3f}")

# Paired comparison of two models on the same questions
d = correct_a - correct_b                       # +1, 0 or -1 per question
se_diff = d.std(ddof=1) / np.sqrt(len(d))
print(d.mean(), "+/-", 1.96 * se_diff)
```

**Clustered data.** If questions come in groups (several per passage, many reviews by one user), the observations within a group are not independent. Compute the average per group and take the standard error across groups, or use a cluster-adjusted method. Ignoring clusters makes error bars too narrow.

**Other sources of wobble.** The test sample is only one source. Random seeds in training, the order of data, and sampling temperature at test time all add variance. A model scored once is a single draw. Where possible, repeat with several seeds and report the spread, or sample each question several times.

**Without a formula.** For statistics with no simple formula (a median, an F1 score, a ranking) estimate the standard error by resampling ([[bootstrap]]).

**Common mistakes.**

- Reporting a difference of 0.5 points on a test set of a few hundred questions as meaningful.
- Treating "the error bars overlap" as "no difference" when the comparison is paired.
- Forgetting that the standard error shrinks only with the *number of independent* observations.

?? Why should two models tested on the same questions be compared using per-question differences?
- To make the error bars bigger.
- *The models' results are linked by the shared questions, so the difference has its own, often smaller, uncertainty.
- Because accuracy cannot be computed otherwise.
- Because the questions are random.
>> A shared question set gives paired data, which removes the question-to-question variation from the comparison.

## 5
**Why this still matters.** Language-model evaluations are often small and expensive: a few hundred hand-checked questions, or a human study. Miller (2024) laid out how to attach standard errors to them, including for clustered questions and for paired comparisons between models.

**Hidden variance.** Henderson and colleagues (2018) showed that results in deep reinforcement learning varied so much across random seeds and implementations that claims of improvement were hard to trust. Dodge and colleagues (2019) argued that language-processing papers should report how results change with the amount of hyperparameter tuning and with random seeds, since a method that looks better may simply have been tuned more. Card and colleagues (2020) examined the statistical power of language-processing experiments and found many comparisons too small to detect the differences being claimed ([[power]]).

**Beyond independent samples.** When benchmark items are near-duplicates, or when a model has seen them in training ([[contamination]]), the usual formula understates the uncertainty. Methods for dependent data, prediction-powered inference that mixes a few human labels with many model labels (Angelopoulos and colleagues, 2023), and the [[bootstrap]] extend the idea.

**Open questions.** How to quote uncertainty for scores on open-ended tasks scored by another model ([[llm-judge]]), where the judge adds its own noise; how to define "the population" of questions a benchmark is a sample from; and whether the field will make error bars a habit rather than an exception ([[benchmarks]], [[evals]]).

?? What did Henderson and colleagues (2018) show about deep reinforcement learning?
- It never varies between runs.
- *Results varied a great deal across random seeds and implementations, making claimed improvements hard to trust.
- It only works on games.
- Larger networks always win.
>> Without repeating runs, a single lucky seed can look like a better method.

@@ bootstrap
say: The bootstrap estimates how uncertain a result is by resampling your own data, with replacement, many times and watching how much the answer moves.
mixup: The bootstrap does not create new information or make a small sample bigger. It only reveals how much your answer would vary if your sample were repeatedly redrawn, and it cannot rescue a sample that is biased or far too small.
real: Bradley Efron introduced the bootstrap in 1979. He named it after the phrase about pulling yourself up by your bootstraps, because the data seemed to be used to measure its own uncertainty. Bootstrapping did not become possible in everyday practice until computers were fast enough to resample thousands of times. Leo Breiman built on it in 1996 with bagging, which trains many models on resampled data and averages them, and in 2001 with random forests.

## 1
You ask 20 people how long their commute takes, and the average is 31 minutes. How sure are you of that? You cannot ask another 20 people, because there is no budget. But you can do something clever with the 20 answers you have.

Write each answer on a slip of paper and put the slips in a hat. Draw one, note it, and put it back. Draw again, note it, put it back. Do that 20 times, and you have a made-up "new survey" of 20 answers, some slips picked twice, others never. Work out its average. Do the whole thing a thousand times.

Now you have a thousand averages. If they are all close to 31, your estimate is steady. If they range from 24 to 38, it is shaky. You measured your own uncertainty without knowing any formulas.

That trick is the **bootstrap**.

?? Why is each slip put back in the hat after being drawn?
- To make the survey longer.
- *So that every draw comes from the same full set, and the same answer can appear more than once.
- Because slips cannot be thrown away.
- To keep the average at exactly 31.
>> Drawing with replacement lets each resample imitate a fresh sample from the same source.

## 2
The **bootstrap** estimates the [[sampling-distribution|sampling distribution]] of a statistic by treating your sample as if it were the whole population. You repeatedly draw $n$ items *with replacement* from your $n$ observations, compute the statistic each time, and look at how those values vary.

The recipe:

1. Resample your data with replacement, to the same size.
2. Compute the statistic (an average, a median, an accuracy, a model score).
3. Repeat thousands of times.
4. The standard deviation of the results is the **bootstrap standard error**; the middle 95% of them is a **bootstrap confidence interval** ([[confidence-intervals]]).

**Why it matters.** The usual formula for a [[sampling-distribution|standard error]] exists only for simple statistics, such as an average. For a median, a ratio, an F1 score or the area under a curve there may be no tidy formula. The bootstrap needs none: it is a [[monte-carlo]] method, using a computer to do the repeating.

**Where you meet it.** Error bars on model metrics, and ensembles: random forests train each tree on a bootstrap resample ([[ensembles]]).

**What it is not.** It is not a way to get more data, and it can mislead with very small samples, with biased samples, or with data points that are not independent.

**How to think about it.** Your sample is your best picture of the world, so sample from the picture. That joins [[monte-carlo]] (the engine: repeat and average) to [[sampling-distribution]] (the thing being estimated), and leads straight to [[ensembles]] and bagging.

?? In a bootstrap resample, how is the new dataset built?
- By collecting new data from the world.
- *By drawing from the original observations at random, with replacement, to the same size.
- By removing the largest values.
- By averaging pairs of observations.
>> Resampling with replacement mimics repeated sampling using only the data in hand.

## 3
**Five numbers, by hand.** Test scores: $4, 7, 5, 9, 6$. The average is $31/5 = 6.2$. Build five bootstrap resamples (each of five draws, with replacement):

| Resample | Values | Average |
|---|---|---|
| 1 | 4, 4, 9, 6, 5 | 5.6 |
| 2 | 7, 9, 9, 5, 6 | 7.2 |
| 3 | 5, 5, 4, 6, 7 | 5.4 |
| 4 | 9, 6, 6, 7, 4 | 6.4 |
| 5 | 7, 4, 5, 5, 9 | 6.0 |

The averages wander between 5.4 and 7.2. With thousands of resamples you would take their standard deviation as the standard error. For these five numbers a formula gives $\text{SE} = s/\sqrt{n} = 1.92/\sqrt 5 \approx 0.86$, and a large bootstrap lands close to that (a little lower, since the bootstrap divides by $n$ rather than $n-1$).

**Which items appear?** The chance that a given item is *missing* from a resample of size $n$ is $(1 - 1/n)^n$, which approaches $e^{-1} \approx 0.368$ as $n$ grows ([[exp-log]]). So each resample contains about 63% of the distinct original items, with the rest filled by repeats. The items left out are called **out-of-bag**, and form a free test set for the model trained on that resample.

**A confidence interval.** Sort 1,000 bootstrap averages and take the 25th smallest and 25th largest: that 2.5% to 97.5% range is the percentile interval.

?? About what fraction of the distinct original items appears in a bootstrap resample of a large dataset?
- About 10%
- About 37%
- *About 63%
- 100%
>> Each item is missed with probability about 1/e, 0.368, so about 63% are included at least once.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)

scores = np.array([4, 7, 5, 9, 6], dtype=float)
boot = np.array([rng.choice(scores, size=len(scores), replace=True).mean()
                 for _ in range(10_000)])
se = boot.std(ddof=1)
lo, hi = np.percentile(boot, [2.5, 97.5])
```

SciPy has this built in: `scipy.stats.bootstrap((scores,), np.mean, confidence_level=0.95)`, with a "BCa" option that corrects for bias and skew.

**For model evaluation**, resample the *test examples* (not the model), recompute the metric each time, and report the interval. Better still, resample the same examples for both models and bootstrap the difference.

**Options and traps.**

| Situation | What to do |
|---|---|
| Items come in groups (users, documents) | Resample whole groups ("cluster bootstrap") |
| Time series | Block bootstrap: resample chunks, not single points |
| Statistic depends on extremes (max, min) | The bootstrap can fail; use other methods |
| Very small $n$ | Intervals are too narrow; treat with caution |
| Expensive metric | Use fewer resamples, or the "bag of little bootstraps" |

**Bagging.** Train a model on each of $B$ resamples and average (or vote). Each model is somewhat different, and averaging reduces variance. Out-of-bag items give a built-in test score with no separate split ([[bagging]], [[random-forests]]).

**Debugging.** If your bootstrap standard error is zero, the statistic probably did not depend on the resampling (a bug with the random seed or the wrong array). If it is much smaller than a formula suggests, check whether your data has dependent items that you are treating as independent.

?? For test examples that come in groups, such as several questions per document, how should you bootstrap?
- Resample individual questions, ignoring the groups.
- *Resample whole groups, so questions from one document stay together.
- Remove all groups with more than one question.
- Do not bootstrap at all.
>> Questions in a group are not independent, so resampling them separately would make the error bars too narrow.

## 5
**Origins and theory.** Efron (1979) published the bootstrap, and Efron and Tibshirani's 1993 book spread it. Bickel and Freedman (1981) proved when it gives correct answers for smooth statistics. It is known to fail for others, such as the sample maximum. Rubin (1981) proposed a Bayesian version that reweights the observations instead of repeating them ([[bayesian-ml]]).

**At scale.** Kleiner and colleagues (2014) proposed the "bag of little bootstraps", which gets bootstrap-quality error bars on very large datasets by working on small subsets, because naive resampling of billions of rows is too costly.

**Uncertainty in learning.** Osband and colleagues (2016) used bootstrapped copies of a network to drive exploration in reinforcement learning: different copies disagree where data is scarce, and the agent explores there ([[bandits]], [[rl-agents]]). Lakshminarayanan and colleagues (2017) built "deep ensembles" for uncertainty and found that training with different random starts worked well, while bootstrap resampling of the data did not help; the question of why ensembles are so good at uncertainty is still studied ([[uncertainty]]).

**For evaluations.** Resampling gives error bars for leaderboard scores and win rates in model comparisons ([[evals]], [[arena]]).

**Open questions.** Reliable intervals for ranking many models at once; bootstrapping when data points are strongly dependent, as with text from the same source; and cheap uncertainty estimates for very large models, where retraining even once is out of reach.

?? What was the idea of the "bag of little bootstraps" (Kleiner and colleagues, 2014)?
- Bootstrapping the weights of a network.
- *Getting bootstrap error bars on huge datasets by working on small subsets, because resampling everything is too costly.
- Removing the need for data.
- Bootstrapping with only one sample.
>> It keeps the bootstrap's usefulness while avoiding the cost of resampling billions of rows.

@@ confidence-intervals
say: A 95% confidence interval comes from a recipe that, repeated on many fresh samples, would capture the true value in 95% of them.
mixup: It does not mean "there is a 95% chance the true value is inside this particular interval". The true value is fixed; the interval is what varies from sample to sample. The 95% describes the recipe's long-run hit rate, which is the part many people get wrong.
real: The Polish statistician Jerzy Neyman introduced confidence intervals in a paper in 1937. Today they appear every time an opinion poll reports a margin of error: a poll that finds 52% support from 1,000 voters, with a margin of about three points, is giving a 95% confidence interval from roughly 49% to 55%.

## 1
A fisherman throws a net at a pond. Sometimes it lands over the fish and sometimes it misses. The fisherman knows that the net lands over the fish 95 times out of 100. Right now, he throws the net. Does he know the fish is under it? No. But he trusts the method.

A **confidence interval** is the net. The fish is the true value you want, such as the real share of voters who support a policy. You cannot see it, so you throw a net of a certain width around your estimate from a sample. The recipe is built so that, over many samples, 95 out of 100 nets would catch the true value.

A wide net is safer, but tells you less. A narrow net is more precise, but misses more often. More data lets you throw a narrow net that still catches the fish nearly every time.

?? A recipe for 95% confidence intervals is applied to 100 different samples. About how many of the resulting intervals will contain the true value?
- All 100.
- *About 95.
- About 50.
- About 5.
>> The 95% describes how often the recipe catches the true value over many repeats.

## 2
A **confidence interval** is a range computed from your sample, built so that the method captures the true value of the quantity in, say, 95% of repeated samples.

For an average or a proportion, the standard recipe is the estimate plus or minus about two standard errors ([[sampling-distribution]]):

$$\hat\theta \;\pm\; 1.96 \times \text{SE}.$$

The number 1.96 comes from the bell curve ([[gaussian]]): 95% of its area lies within 1.96 standard deviations of the middle ([[clt]]).

**Where you meet it.** Opinion polls ("margin of error"), clinical trials, A/B test reports, and any careful comparison of two AI models.

**What it is not.**

- It is **not** a 95% probability that the true value lies in *this* interval. Before you collect data, the recipe has a 95% chance of capturing it; once the interval exists, it either does or it does not.
- It is **not** the range that contains 95% of the data. It is about the uncertainty of an estimate, not the spread of individual points.
- If two intervals overlap a little, the difference may still be real.

**Width.** It shrinks with more data (as $1/\sqrt n$), with less noisy data, and with a lower confidence level. Asking for 99% instead of 95% widens it, since 99% needs about 2.58 standard errors.

**How to think about it.** An estimate without an interval is half a statement. The interval follows from the standard error and the bell curve, which is how [[sampling-distribution]] and [[clt]] feed it. It underlies honest model comparison ([[evals]]) and links to [[hypothesis-tests]]: a value outside the 95% interval would be rejected at the 5% level.

?? Which statement about a 95% confidence interval is correct?
- There is a 95% chance the true value lies in this exact interval.
- 95% of the data points lie inside the interval.
- *The method that produced it captures the true value in 95% of repeated samples.
- The true value is definitely inside it.
>> The 95% describes the long-run reliability of the recipe, not the probability for one finished interval.

## 3
**A poll.** 1,000 voters are asked and 52% say yes. The standard error of a proportion is

$$\text{SE} = \sqrt{\frac{0.52 \times 0.48}{1000}} = \sqrt{0.0002496} \approx 0.0158.$$

The 95% interval is $0.52 \pm 1.96 \times 0.0158 = 0.52 \pm 0.031$, which is about 48.9% to 55.1%. This interval includes 50%, so the poll cannot say the yes side is ahead.

**A model's accuracy.** On 400 test questions a model scores 84%. $\text{SE} = \sqrt{0.84 \times 0.16/400} = \sqrt{0.000336} \approx 0.0183$. Interval: $0.84 \pm 0.036$, or 80.4% to 87.6%.

| Confidence level | Multiplier | Interval for the model |
|---|---|---|
| 90% | 1.645 | 81.0% to 87.0% |
| 95% | 1.96 | 80.4% to 87.6% |
| 99% | 2.576 | 79.3% to 88.7% |

**Watching the long run.** Imagine drawing 100 samples and computing a 95% interval from each. They would bounce about the true value, and about five of the hundred would miss it entirely. You never know which five.

**When the formula fails.** Suppose a model makes 0 errors in 20 tests. The simple formula gives an interval from 0% to 0%, which is absurd. The Wilson interval gives an upper limit of about 16% errors, and a handy rule says that after $n$ error-free trials, the 95% upper limit is about $3/n$ (here 15%).

?? A model gets 84% of 400 test questions right, with a standard error of 1.8 points. What is the approximate 95% interval?
- 84% plus or minus 1.8 points.
- *84% plus or minus 3.6 points.
- 84% plus or minus 18 points.
- 80% to 100%.
>> Two standard errors (1.96 × 1.8) is about 3.6 points on each side.

## 4
```python
from statsmodels.stats.proportion import proportion_confint
k, n = 336, 400                                   # correct answers out of questions
print(proportion_confint(k, n, alpha=0.05, method="wilson"))   # about (0.80, 0.87)
print(proportion_confint(0, 20, alpha=0.05, method="wilson"))  # (0.0, 0.16): sensible even with zero errors
```

**For an arbitrary statistic**, use the [[bootstrap]]: resample your data thousands of times, compute the statistic, and read off the 2.5th and 97.5th percentiles.

**Choosing a method.**

| Situation | Method |
|---|---|
| Large sample, average or proportion | Estimate $\pm 1.96\,$SE |
| Small or extreme proportion | Wilson or exact (Clopper-Pearson) |
| Awkward statistic (F1, median, AUC) | Bootstrap |
| Items in clusters | Cluster-adjusted errors or cluster bootstrap |
| Predictions for new individual cases | Prediction or conformal intervals (not the same thing) |

**Mistakes to avoid.**

- **Confusing the interval for the mean with the range of the data.** A model's accuracy can be known to within 2 points while individual question outcomes are all-or-nothing.
- **Comparing by overlap.** Two intervals that overlap slightly can still hide a real difference; compute an interval for the *difference*.
- **Peeking**: stopping a test when the interval looks favourable inflates false findings ([[hypothesis-tests]]).
- **Reporting only the point estimate**, and ranking models by differences smaller than the interval.

**Matching to decisions.** Ask what size of difference matters. If the entire interval for an improvement is within what you would shrug at, you have a clear answer: it does not matter. If it straddles zero, you need more data ([[power]]).

?? Why can two 95% confidence intervals overlap slightly while the true difference is still real?
- Overlap always means the difference is zero.
- *The interval for the difference has its own, smaller width; overlap of the two separate intervals is a cruder test.
- Intervals cannot overlap.
- Overlap is meaningless for any statistic.
>> Comparing intervals by overlap is conservative; compute an interval for the difference directly.

## 5
**Meaning and misuse.** Neyman (1937) defined intervals by their long-run coverage. Hoekstra and colleagues (2014) surveyed students and researchers and found that both groups endorsed, on average, more than three of six false statements about what a confidence interval means, including the "95% chance for this interval" reading. The Bayesian alternative, the credible interval, does give a direct probability about the quantity, at the price of a prior ([[bayes]], [[bayesian-ml]]).

**Intervals for predictions.** Conformal prediction (Vovk and colleagues, 2005; see Angelopoulos and Bates, 2021, for a gentle account) wraps almost any model and produces prediction sets that cover the true answer with a chosen probability, assuming only that the data are exchangeable. It is attractive for AI, because it needs no assumption about the model.

**Mixing human and model labels.** Angelopoulos and colleagues (2023) showed in "prediction-powered inference" how to use a small set of trustworthy human labels together with many predictions from a model to get valid, narrower intervals, which is promising when labelling is expensive, as with scoring model outputs.

**For evaluations.** Miller (2024) argued that interval estimates, including for paired comparisons and clustered questions, should be reported for model benchmarks ([[evals]], [[benchmarks]]).

**Open questions.** Valid intervals when test data differ from training data ([[drift]]); intervals for rankings of many models at once; and what coverage means when benchmark questions are written by hand and not drawn at random from any population.

?? What does prediction-powered inference (Angelopoulos and colleagues, 2023) aim to do?
- Replace all human labels with model predictions.
- *Combine a few trusted labels with many model predictions to get valid and narrower confidence intervals.
- Make confidence intervals wider.
- Predict the stock market.
>> The human labels correct for the model's errors, while the model's predictions add statistical strength.

@@ hypothesis-tests
say: A significance test asks whether a difference is bigger than chance alone would readily produce, and a p-value is how surprising the data would be if nothing were really going on.
mixup: A p-value is not the probability that your hypothesis is true, nor the probability the result was due to chance. It is the probability of data this extreme if there were no real effect. A p-value of 0.04 does not mean there is a 96% chance the effect is real.
real: In 2016 the American Statistical Association issued a statement on p-values, the first time it had set out guidance on a specific point of statistical practice. It warned that a p-value does not measure the probability that a hypothesis is true, that a result should not be judged by whether it crosses a threshold such as 0.05, and that a p-value says nothing about the size or importance of an effect.

## 1
A friend says she can tell Coke from Pepsi blind. You pour ten pairs of cups and she gets 6 right. Is that skill? Hardly: you would get about 5 by flipping a coin, and 6 is not far off. Now suppose she gets 10 out of 10. Pure luck would produce that only about once in a thousand tries, so you start to believe her.

That is the logic of a **significance test**. First imagine that nothing special is going on: she is just guessing. Then ask, "If that were true, how often would I see a result at least as striking as this?" If the answer is "quite often", your result is no evidence of anything. If it is "almost never", the idea that nothing is going on becomes hard to believe.

The answer to that question is called a **p-value**. A small p-value says your data would be rare if it were all chance. It does not say how big or how useful the effect is, and it does not say that the explanation you prefer is true.

?? Your friend gets 6 out of 10 blind tastings right. What does a significance test say?
- She definitely has no skill.
- *Guessing would give a result at least this good fairly often, so this is weak evidence of skill.
- She definitely has skill.
- The test cannot be done with ten cups.
>> Six out of ten is well within what guessing produces, so it gives little reason to doubt that she is guessing.

## 2
A **significance test** has a fixed pattern:

1. **Null hypothesis**: the boring story, "no real difference, only chance".
2. **Test statistic**: a number summarising how far the data departs from that story, usually measured in standard errors ([[sampling-distribution]]).
3. **P-value**: the probability, assuming the null is true, of getting a statistic at least as extreme as the one you saw. It is a [[conditional|conditional probability]].
4. **Decision**: if the p-value falls below a pre-chosen threshold $\alpha$ (often 0.05), call the result "statistically significant" and reject the null.

**Where you meet it.** Every A/B test at a large website, drug trials, and any claim that one AI model is better than another ([[ab-test]]).

**What it is not.**

- It is **not** the probability that the null hypothesis is true. For that you need a prior ([[bayes]]).
- "Not significant" is **not** proof of no effect: a small test may simply be unable to see one ([[power]]).
- "Significant" is **not** "important". With millions of users, a tiny and useless difference can have a minuscule p-value.
- **0.05** is a convention, not a law of nature.

**Two kinds of error.** A *false positive* (rejecting a true null) happens at a rate you choose with $\alpha$. A *false negative* (missing a real effect) depends on how much data you have.

**How to think about it.** A test is a measuring stick: how many standard errors from "nothing"? That joins [[sampling-distribution]] (the size of a chance wobble) to [[conditional]] (the definition of a p-value). It leads on to [[power]], [[multiple-testing]], [[ab-test]] and the [[permutation-test]].

?? What does a p-value of 0.03 tell you?
- There is a 3% chance the null hypothesis is true.
- There is a 97% chance the effect is real.
- *If there were no real effect, data this extreme would turn up about 3% of the time.
- The effect is large.
>> A p-value is a probability about the data given the null hypothesis, not about the hypothesis itself.

## 3
**A coin, by hand.** A coin lands heads 60 times in 100 flips. Is it unfair?

- Null hypothesis: the coin is fair, $p = 0.5$.
- Expected heads: 50. The standard error of the count is $\sqrt{100 \times 0.5 \times 0.5} = 5$.
- Test statistic: $z = (60 - 50)/5 = 2$, two standard errors above expectation.
- Two-sided p-value (heads or tails could be the surprise) from the bell curve: about $0.046$. The exact binomial calculation gives about $0.057$.

Notice the two methods land on opposite sides of 0.05. That is a warning, not a flaw: the line is arbitrary, and a result near it is borderline whichever method you use.

**Two models.** Model A scores 78% on 1,000 questions and model B scores 75% on a different 1,000.

$$\text{SE}_{\text{diff}} = \sqrt{\frac{0.78 \times 0.22}{1000} + \frac{0.75 \times 0.25}{1000}} = \sqrt{0.000359} \approx 0.0190.$$

$z = 0.03 / 0.0190 \approx 1.58$, which gives $p \approx 0.11$. A 3-point gap on 1,000 questions each is not significant by this test, so you cannot rule out luck.

**Rough guide.**

| $z$ (standard errors) | Two-sided p-value |
|---|---|
| 1.0 | 0.32 |
| 1.64 | 0.10 |
| 1.96 | 0.05 |
| 2.58 | 0.01 |
| 3.29 | 0.001 |

?? A result is 2.58 standard errors away from what chance alone would give. Roughly what is the two-sided p-value?
- 0.5
- 0.1
- 0.05
- *0.01
>> About 99% of a bell curve lies within 2.58 standard deviations, so only about 1% falls outside.

## 4
```python
from scipy import stats

print(stats.binomtest(60, 100, 0.5).pvalue)            # 0.0569, exact
a = [1]*780 + [0]*220; b = [1]*750 + [0]*250
print(stats.ttest_ind(a, b, equal_var=False).pvalue)    # about 0.11
```

**Choosing a test.**

| Data | Test |
|---|---|
| Two group averages | $t$-test (Welch's version if spreads differ) |
| Same items under two conditions | Paired $t$-test, or McNemar's test for right/wrong |
| Counts in categories | Chi-squared ([[group-tests]]) |
| No distribution you trust | [[permutation-test]] or [[bootstrap]] |
| More than two groups | ANOVA ([[group-tests]]) |

**Report more than p.** Give the effect size and a confidence interval ([[confidence-intervals]]). A p-value of 0.001 for a gain of 0.1 points is probably not worth shipping.

**Common failures.**

- **Peeking**: checking the p-value daily and stopping when it dips below 0.05 raises the false-positive rate far above 5%. Fix the sample size in advance ([[power]]) or use a sequential test.
- **Many tests**: with 20 tests at 0.05, you expect a false positive ([[multiple-testing]]).
- **Dependent data**: counting repeated measurements from the same user as independent makes p-values far too small ([[independence]]).
- **Wrong direction**: choosing a one-sided test after seeing which way the data points.
- **Reading non-significance as equivalence**: "no significant difference" is not "the same". To show that two things are equivalent, test for equivalence directly.

?? Why is checking a p-value every day and stopping when it first falls below 0.05 a problem?
- It makes the experiment cost more.
- *Each look is another chance for luck to cross the line, so the false-positive rate rises well above 5%.
- It makes the p-value larger.
- Nothing is wrong with it.
>> A fixed threshold only controls errors when the stopping rule is fixed in advance.

## 5
**Origins and a dispute.** Fisher popularised the p-value as a measure of evidence in the 1920s; Neyman and Pearson reframed testing as a decision rule with controlled error rates. Modern practice is a blend of both that neither author fully endorsed. The American Statistical Association (2016) statement set out six principles for using p-values, and Benjamin and colleagues (2018) proposed tightening the default threshold for new discoveries to 0.005.

**A replication crisis.** Ioannidis (2005) argued that, with low power, flexible analyses and many hypotheses tested, most published findings could be false. The Open Science Collaboration (2015) repeated 100 psychology studies: 97% of the originals had reported significant results, but only 36% of the replications did.

**Testing while learning.** Johari and colleagues (2017) showed how peeking inflates errors in online experiments and proposed "always-valid" p-values that allow continuous monitoring. E-values (Vovk and Wang, 2021; Grunwald, de Heide and Koolen, on "safe testing") are an alternative that stays valid when you combine evidence and decide when to stop.

**For AI.** Evaluations compare many models, prompts and benchmarks, so significance is easily overstated ([[multiple-testing]], [[evals]], [[benchmarks]]). Drift monitors use tests to decide whether live data has changed ([[drift]]).

**Open questions.** What replaces the 0.05 ritual; how to test claims about systems whose behaviour depends on the prompt and varies run to run; and how to combine a significance test with the size of effect that matters to the people affected.

?? What did the Open Science Collaboration (2015) find when it repeated 100 psychology studies?
- Every result replicated.
- *Most original results had been significant, but only about a third of the replications were.
- No study could be repeated.
- The replications were all more significant.
>> 97% of the original studies reported significance versus 36% of the replications, pointing to inflated or lucky findings.

@@ graphs
say: A graph is a set of dots joined by lines, a simple way to describe connections, from road maps and molecules to friendships and facts.
mixup: A graph here is not a chart with axes. It is a network: things (nodes) and the links between them (edges). The word for a line chart is the same, but the idea is unrelated.
real: In 1736 the mathematician Leonhard Euler studied a puzzle from the city of Konigsberg (now Kaliningrad): could you take a walk that crosses each of its seven bridges exactly once? He treated the four areas of land as dots and the bridges as lines, and showed that no such walk exists. This is usually counted as the first paper in graph theory.

## 1
Think of a map of the metro. It does not show the real shape of the city or how far apart the stations are. It shows only two things: the stations, and which ones are joined by a line. That is enough to plan a journey.

Now think of your friends. Draw a dot for each person and a line between each pair who know each other. You can now ask questions: who knows the most people? Who connects two groups? How many handshakes separate you from a stranger?

The same drawing works for roads and towns, for atoms in a molecule, for web pages and the links between them, and for facts in a library of knowledge. A drawing of dots and lines is called a **graph**, the dots are **nodes** and the lines are **edges**.

The point is that once you see something as a graph, you can reuse the same tools for it, whatever it is made of.

?? What does a metro map keep and what does it throw away?
- It keeps distances and throws away connections.
- *It keeps which stations connect, and throws away exact positions and distances.
- It keeps everything.
- It keeps only the colours of the lines.
>> A graph records connections, and a useful picture often ignores everything else.

## 2
A **graph** is a collection of **nodes** (also called vertices) and **edges** joining pairs of them.

**Kinds of graph.**

- **Undirected**: an edge goes both ways (friendship).
- **Directed**: an edge has a direction (a web link, "follows", cause and effect).
- **Weighted**: each edge carries a number (distance, cost, probability).
- **Labelled**: edges have types, such as "born in" or "works for" ([[knowledge-graphs]]).

**Words to know.** The **degree** of a node is how many edges touch it. A **path** is a chain of edges. A graph is **connected** if every node can reach every other. A **tree** is a connected graph with no loops. A **cycle** is a path that returns to its start.

**Where you meet it.** Road routing and delivery planning ([[search]]), social and web networks, molecules in drug discovery, fraud rings in banking, and knowledge graphs ([[graph-data]]).

**What it is not.** Not a chart with axes, and not a table. A graph describes *relationships*; a table of rows describes *records*. You can turn one into the other, but they ask different questions.

**How to think about it.** A graph is a [[matrix]] in disguise: the **adjacency matrix** has a 1 in row $i$, column $j$ when there is an edge from node $i$ to $j$. So the tools of linear algebra apply. A [[markov|Markov chain]] is a graph whose edges carry probabilities. A [[bayes-nets|Bayesian network]] is a directed graph of causes. A [[state-space]] is a graph of situations and the moves between them. And [[gnn|graph neural networks]] learn from graph-shaped data directly.

?? What is the degree of a node?
- The number of nodes in the graph.
- *The number of edges that touch it.
- The length of the longest path.
- The weight of its heaviest edge.
>> Degree counts how many connections a node has.

## 3
**A small graph by hand.** Four nodes A, B, C, D and edges A-B, A-C, B-C, C-D.

As an **adjacency matrix** (row and column order A, B, C, D):

$$\begin{pmatrix} 0&1&1&0\\ 1&0&1&0\\ 1&1&0&1\\ 0&0&1&0 \end{pmatrix}$$

**Degrees**: A has 2, B has 2, C has 3, D has 1. They add up to 8, which is twice the number of edges (4), because each edge touches two nodes.

**Shortest path from A to D** by breadth-first search ([[bfs-dfs]]): start at A (distance 0); its neighbours B and C are at distance 1; C's neighbour D is at distance 2. So A, C, D is a shortest path of 2 edges.

**Counting walks.** Multiply the matrix by itself. The entry in row $i$, column $j$ of $A^2$ counts the walks of exactly two steps from $i$ to $j$. From A to D: only A, C, D, so the entry is 1. From A to A: A to B to A and A to C to A, so 2, which equals A's degree.

**Back to Konigsberg.** Euler counted edges at each of the four land areas: 5, 3, 3 and 3. A walk crossing every bridge once can have at most two nodes of odd degree (the start and the end). All four are odd, so no such walk exists.

?? In the small graph, how many edges does node C touch?
- 1
- 2
- *3
- 4
>> C is joined to A, B and D, so its degree is 3.

## 4
```python
import networkx as nx

G = nx.Graph([("A", "B"), ("A", "C"), ("B", "C"), ("C", "D")])
print(dict(G.degree()))                    # {'A': 2, 'B': 2, 'C': 3, 'D': 1}
print(nx.shortest_path(G, "A", "D"))       # ['A', 'C', 'D']
print(nx.to_numpy_array(G, nodelist="ABCD"))
```

**How to store a graph.**

| Format | Memory | Good for |
|---|---|---|
| Adjacency matrix | $V^2$ numbers | Small or dense graphs; linear algebra |
| Adjacency list | $V + E$ entries | Large, sparse graphs; walking neighbours |
| Edge list | $E$ rows | Data files and databases ([[graph-db]]) |
| Sparse matrix (CSR) | $V + E$ | Fast matrix products on big graphs |

Most real graphs are **sparse**: a social network of a billion people has far fewer than a billion squared edges, so a dense matrix is out of the question.

**Typical algorithms.** Search for a route ([[bfs-dfs]], [[astar]]); rank nodes by importance ([[markov|PageRank]]); find communities ([[clustering]]); find the least costly connection of all nodes (minimum spanning tree); decide whether a graph contains a loop.

**Costs.** Breadth-first search takes time proportional to $V + E$. Some graph problems are hard: finding the longest path, or colouring a map with the fewest colours, has no known fast general method ([[complexity]]).

**Pitfalls.** Mixing up directed and undirected edges; treating a missing edge as "no relation" when it means "not yet recorded"; forgetting that real graphs have a few huge hubs, so averages mislead, and one node's neighbours can number in the millions.

?? Why do large real-world graphs usually use adjacency lists or sparse matrices rather than a full adjacency matrix?
- Adjacency matrices cannot represent edges.
- *Most nodes connect to few others, so a full V by V matrix is mostly zeros and far too large.
- Lists are always faster for every operation.
- Matrices only work for directed graphs.
>> A billion-node graph would need a billion-squared table, nearly all empty.

## 5
**Learning on graphs.** Kipf and Welling (2017) introduced graph convolutional networks, which update each node's vector from its neighbours' ([[gnn]]). Gilmer and colleagues (2017) described a general "message passing" framework and used it to predict the properties of molecules. Battaglia and colleagues (2018) argued that graph-structured models give AI a useful bias towards reasoning about objects and relations. Xu and colleagues (2019) showed that standard message-passing graph networks can tell apart no more graphs than a classic test of graph similarity (the Weisfeiler-Lehman test), and designed one that matches it, which gave the field a theory of what such networks can and cannot see. Alon and Yahav (2021) described "over-squashing": information from many distant nodes gets squeezed into one fixed-size vector.

**Graphs and transformers.** A transformer can be seen as attention over a graph in which every token is joined to every other. Making attention follow a real graph's edges (graph transformers) is an active area.

**Graphs as memory.** Retrieval over a graph of entities and relations lets a system join facts across documents. Edge and colleagues (2024) described a "graph RAG" method in which a model builds a graph from a corpus and summarises communities of related entities to answer broad questions ([[graph-rag]]). Agent memory built as graphs is a growing area.

**Discovery.** Merchant and colleagues (2023, GNoME) used graph networks to predict the stability of crystal structures and proposed millions of candidate materials ([[materials-discovery]]).

**Open questions.** Learning from graphs that change over time; scaling to billions of nodes; avoiding over-squashing; and deciding when an explicit graph helps more than letting a model infer relations from text.

?? What problem did Alon and Yahav (2021) call "over-squashing"?
- Graphs with too few nodes.
- *Information from many distant nodes being squeezed into a single fixed-size vector, so long-range signals are lost.
- Graphs that cannot be drawn.
- Training that uses too little memory.
>> Messages passed through a bottleneck lose detail, which limits graph networks on tasks needing long-range information.

@@ random-variables
say: A random variable is a number whose value is decided by chance, such as the roll of a die, the height of the next person through the door, or tomorrow's sales.
mixup: A random variable is not a variable in the programming sense that holds one value you do not know yet. It is better thought of as a whole machine for producing numbers, described by the chances of each value. It is also not the particular number you happened to get, which is called a realisation.
real: In 1933 the Russian mathematician Andrey Kolmogorov published a short book that put probability on firm mathematical footing. In his framework a random variable is a function that attaches a number to each possible outcome of a chance experiment. Almost every use of probability in statistics and machine learning today rests on that setup.

## 1
Roll a die. Before it lands, you cannot say what number you will get. But you know a lot: it will be one of 1 to 6, each equally likely, and over many rolls the average will settle near 3.5.

Now picture the die as a little machine with a button. Each press gives a number, and which number is up to chance. That machine is a **random variable**: not a single number, but a number-making process with known habits.

Plenty of things behave like this. Tomorrow's rain in millimetres. How many customers walk in at lunchtime. The length of the next word a speaker says. The answer a language model gives to the same question. In each case you cannot know the exact value ahead of time, but you can describe how likely each value is.

And you can do arithmetic with such machines. Add two dice and the total is a new random variable, with its own habits.

?? You roll two dice and add them. What is the total?
- A fixed number, 7.
- *A new random variable with its own spread of likely values.
- Always an even number.
- It cannot be described.
>> Combining random variables gives another random variable, whose chances can be worked out.

## 2
A **random variable** assigns a number to each possible outcome of a chance process. We usually write it with a capital letter, $X$, and a particular value it takes with a lower-case one, $x$.

- **Discrete**: takes separate values, such as a die roll or a count of clicks.
- **Continuous**: can take any value in a range, such as a height or a waiting time ([[densities]]).

What defines it is its [[distribution]]: the list or curve that says how likely each value is. Two summaries are used all the time:

- the **expected value** (the long-run average), $\mathbb{E}[X]$;
- the **variance** (how far values typically stray from it), $\operatorname{Var}(X)$, whose square root is the standard deviation ([[average]]).

**Where you meet it.** Any prediction with uncertainty treats the outcome as a random variable: the demand for a product, the time until a machine fails, a user's next click. A language model's next token is a random variable over the vocabulary ([[next-token]]).

**What it is not.** It is not one unknown number. "X = 4" is an *outcome*; $X$ itself is the whole process. And it is not always "random" in a mystical sense: a quantity you are merely ignorant about, like the contents of a sealed box, can be modelled the same way.

**How to think about it.** A random variable is how you turn messy uncertainty into something you can compute with. It sits on top of [[probability]] (the chances), is described by a [[distribution]] (the shape of those chances), and feeds everything that follows: [[independence]] (do two of them affect each other?), [[correlation]] (do they move together?), [[expectation-values]], and, for AI, treating a model's output as a distribution instead of a single answer.

?? What is the expected value of a random variable?
- The most likely single outcome.
- *The long-run average of its values.
- The largest value it can take.
- The value you will get on the next trial.
>> It is the average you would approach over very many repeats, weighted by how likely each value is.

## 3
**Two dice.** Let $X$ be the sum of two fair dice. There are 36 equally likely pairs.

| Sum | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ways | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |
| Probability | 1/36 | 2/36 | 3/36 | 4/36 | 5/36 | 6/36 | 5/36 | 4/36 | 3/36 | 2/36 | 1/36 |

**Expected value.** Multiply each sum by its probability and add. By the symmetry of the table this is 7. You can see it more simply: one die averages 3.5, and averages of sums add, so $\mathbb{E}[X] = 3.5 + 3.5 = 7$.

**Variance.** One die has variance $\mathbb{E}[D^2] - 3.5^2 = 91/6 - 12.25 = 35/12 \approx 2.92$. For independent dice, variances add ([[independence]]): $\operatorname{Var}(X) = 35/6 \approx 5.83$, so the standard deviation is about 2.42.

**A question using the table.** What is $P(X \ge 10)$? Add the entries for 10, 11, 12: $(3 + 2 + 1)/36 = 6/36 = 1/6$.

**New variables from old ones.** If $Y = 2X + 1$, then $\mathbb{E}[Y] = 2\,\mathbb{E}[X] + 1 = 15$, and $\operatorname{Var}(Y) = 4 \operatorname{Var}(X) \approx 23.3$. Adding a constant shifts the average; multiplying scales the spread by the square of the factor.

?? Two fair dice are rolled. What is the probability that the sum is at least 10?
- 1/12
- *1/6
- 1/3
- 1/2
>> Three sums qualify, with 3, 2 and 1 ways: 6 of the 36 pairs, which is 1/6.

## 4
```python
import numpy as np
rng = np.random.default_rng(1)
X = rng.integers(1, 7, size=(1_000_000, 2)).sum(axis=1)   # sum of two dice
print(X.mean(), X.var())                                   # about 7.0 and 5.83
print((X >= 10).mean())                                    # about 0.167
```

**Laws worth memorising.**

- Linearity: $\mathbb{E}[aX + bY] = a\,\mathbb{E}[X] + b\,\mathbb{E}[Y]$, always, even if $X$ and $Y$ are dependent.
- Variance of a sum: $\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$ ([[correlation]]).
- For any function: $\mathbb{E}[g(X)] = \sum_x g(x)\,P(X = x)$, which is a [[monte-carlo]] average if you sample.

**In ML code.** A classifier outputs a distribution over classes: `torch.distributions.Categorical(logits=z)` gives you `.sample()`, `.log_prob()` and `.entropy()`. A regression model that outputs a mean and a variance models the target as a normal random variable, trained by [[mle|maximum likelihood]].

**Two kinds of uncertainty.** *Aleatoric* uncertainty is chance inherent in the world (the die). *Epistemic* uncertainty is ignorance a model could reduce with more data. Telling them apart changes what you do about them ([[uncertainty]]).

**Typical errors.** Treating the average as the answer when the spread matters (an average delivery time of 3 days with a long tail); forgetting that the variance of a difference also adds variances; and using a normal model for quantities that are clearly skewed or heavy-tailed ([[dist-zoo]]).

?? Does linearity of expectation, E[X + Y] = E[X] + E[Y], require X and Y to be independent?
- Yes, always.
- *No, it holds whether or not they are independent.
- Only for dice.
- Only for continuous variables.
>> Averages add regardless of dependence; it is the variance of a sum that needs independence (or a covariance term).

## 5
**Distributions instead of numbers.** In reinforcement learning an agent normally estimates the *average* future reward of an action. Bellemare, Dabney and Munos (2017) proposed learning the whole distribution of returns, and showed that this gives better results on Atari games than averages alone ([[reinforcement]], [[deep-rl]]).

**Kinds of uncertainty in deep learning.** Kendall and Gal (2017) separated aleatoric from epistemic uncertainty in computer-vision models and showed how to estimate both, for example so that a self-driving system could tell "this image is noisy" from "I have never seen anything like this".

**A language model's answers as random variables.** The same question, asked several times, produces different strings. Kuhn, Gal and Farquhar (2023) pointed out that different wordings of the same meaning split the probability, so the usual measure of uncertainty overstates doubt; they proposed "semantic entropy", which groups answers by meaning first. Farquhar and colleagues (2024) used it to flag likely hallucinations ([[hallucination]], [[calibration]]).

**Probabilistic programming.** Languages such as Stan, PyMC and Pyro let you write a model as a program full of random variables and then infer the unknowns ([[prob-programs]]).

**Open questions.** How to define the random variable "the answer of an assistant" when meanings, not words, matter; how to represent uncertainty over structured outputs such as code or plans; and how to make estimates of epistemic uncertainty trustworthy in networks with billions of weights.

?? What did Bellemare, Dabney and Munos (2017) propose learning in reinforcement learning?
- The average reward only.
- *The full distribution of possible returns, instead of only their average.
- A smaller reward.
- Rewards with no randomness.
>> Keeping the whole distribution preserves information about risk and variability that an average discards.

@@ independence
say: Two things are independent when knowing the value of one tells you nothing about the other.
mixup: Independent is not the same as mutually exclusive, and it is not the same as uncorrelated. Mutually exclusive events are strongly dependent (if one happens, the other cannot). Two variables can be uncorrelated yet one can completely determine the other.
real: At the Monte Carlo casino in August 1913, the roulette ball landed on black 26 times in a row. Gamblers, convinced that red was "due", bet heavily against black and lost large sums. Each spin is independent of the last, so a long run of one colour changes nothing about the next spin. The episode is why the mistake is called the gambler's fallacy.

## 1
You flip a coin and it lands heads five times in a row. Is tails now "due"? No. The coin has no memory. The next flip is just as likely to be heads as ever. Knowing what happened before tells you nothing about what happens next. The flips are **independent**.

Compare that with two things that are *not* independent. Whether it rains today and whether people carry umbrellas: if you see lots of umbrellas, you should raise your guess that it is raining. One thing carries information about the other.

So the test for independence is a question: "If I find out about the first thing, should that change my guess about the second?" If not, they are independent. If yes, they are linked.

This matters because independent things are easy to handle. You can work out the chance of both happening by simply multiplying their separate chances.

?? A fair coin has landed on heads six times in a row. What is the chance the next flip is heads?
- Lower than 50%, because tails is due.
- Higher than 50%, because heads is on a streak.
- *Still 50%.
- Impossible to say.
>> Flips are independent, so the past gives no information about the next one.

## 2
Two events $A$ and $B$ are **independent** if learning that one happened leaves the probability of the other unchanged:

$$P(A \mid B) = P(A) \quad\Longleftrightarrow\quad P(A \text{ and } B) = P(A)\,P(B).$$

This is a statement about [[conditional|conditional probability]]. The second form is the one you use: for independent events, you multiply.

Two [[random-variables|random variables]] are independent if this holds for every pair of events they can produce.

**Where you meet it.** Simple models assume it to stay tractable: [[naive-bayes]] treats each word in an email as independent of the others, given the class. Statistical formulas for standard errors and tests assume the data points are independent ([[sampling-distribution]], [[hypothesis-tests]]). A data scientist's worst surprises often come from independence that did not hold.

**What it is not.**

- **Not mutually exclusive.** If you cannot have both a heads and a tails on one flip, those events are exclusive, which makes them *dependent*: knowing one happened tells you the other did not.
- **Not the same as uncorrelated.** Correlation only detects a straight-line link ([[correlation]]).
- **Not always plausible.** Data from the same user, document or day are rarely independent.

**Conditional independence.** Two things can be dependent overall but independent once you know a third thing. Ice-cream sales and drownings move together (both rise in summer), but given the temperature they may be unrelated. Graphical models are built from such statements ([[bayes-nets]]).

**How to think about it.** Independence is the assumption that makes counting and multiplying legitimate. It joins [[conditional]] (what it is defined by) to [[naive-bayes]] and [[bayes-nets]] (which bet on it), and to the hidden dependence that quietly ruins evaluations ([[leakage]]).

?? If events A and B are independent, how do you find the chance that both happen?
- Add their probabilities.
- *Multiply their probabilities.
- Take the larger one.
- Subtract one from the other.
>> Independence means P(A and B) = P(A) × P(B).

## 3
**Two dice.** Let $A$ = "the first die shows 6", $B$ = "the sum is 7", $C$ = "the sum is 11". There are 36 equally likely pairs.

- $P(A) = 6/36 = 1/6$.
- $P(B) = 6/36 = 1/6$ (the pairs 1-6, 2-5, 3-4, 4-3, 5-2, 6-1).
- $P(A \text{ and } B) = 1/36$, only the pair (6, 1).

Is $P(A)P(B) = 1/6 \times 1/6 = 1/36$? Yes. So $A$ and $B$ are independent: knowing the first die is a 6 does not change the chance of a 7, because whatever the first die shows, exactly one value of the second makes the sum 7.

Now test $C$:

- $P(C) = 2/36 = 1/18$ (the pairs 5-6 and 6-5).
- $P(A \text{ and } C) = 1/36$ (the pair 6-5).
- $P(A)P(C) = 1/6 \times 1/18 = 1/108$, which is not $1/36$.

So $A$ and $C$ are **dependent**. Learning that the first die is a 6 raises the chance of a sum of 11 from 1/18 to 1/6.

**Uncorrelated but dependent.** Let $X$ be $-1$, $0$ or $1$ with equal chance, and $Y = X^2$. Then $Y$ is completely determined by $X$. But $\mathbb{E}[X] = 0$ and $\mathbb{E}[XY] = \mathbb{E}[X^3] = 0$, so the covariance is zero. Correlation misses the dependence entirely.

?? A and B are independent, with P(A) = 0.3 and P(B) = 0.5. What is P(A and B)?
- 0.8
- 0.2
- *0.15
- 0.5
>> Multiplying the probabilities gives 0.3 × 0.5 = 0.15.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)
d = rng.integers(1, 7, size=(1_000_000, 2))
A = d[:, 0] == 6
B = d.sum(axis=1) == 7
C = d.sum(axis=1) == 11
print((A & B).mean(), A.mean() * B.mean())   # both about 0.0278: independent
print((A & C).mean(), A.mean() * C.mean())   # about 0.0278 vs 0.0093: dependent
```

**Testing for independence in data.**

- **Two categorical variables**: the chi-squared test of independence ([[group-tests]]).
- **Any kind of dependence**: mutual information is zero only if the variables are independent; kernel methods such as HSIC detect non-linear links.
- **Time series**: check the autocorrelation; independent data should show none ([[time-series]]).

**The i.i.d. assumption.** Most of machine learning assumes examples are "independent and identically distributed". It is behind the train/test split ([[test-set]]), cross-validation, and the standard error formulas.

**Where it breaks.**

- **Duplicates and near-duplicates** shared between training and test sets make the test score optimistic ([[leakage]], [[dedup]], [[contamination]]).
- **Groups**: several rows per patient or per user; split by group, not by row.
- **Time**: tomorrow's data depends on today's; split by date ([[drift]]).
- **Clustered benchmark questions** that share a passage ([[sampling-distribution]]).

**Naive Bayes** multiplies per-feature likelihoods as if the features were independent given the class. It is often accurate enough for ranking, but its probabilities come out overconfident when features are strongly linked ([[calibration]]).

?? Why can a random split of rows into training and test sets give a misleading score for medical images from the same patients?
- Medical images cannot be split.
- *Images from one patient are dependent, so the model can recognise the patient and look better than it would on new patients.
- Random splits are always unfair.
- Patients are always identical.
>> Splitting by patient keeps related examples together, so the test measures performance on new individuals.

## 5
**Hidden dependence in AI evaluation.** Barz and Denzler (2020) found that the image benchmarks CIFAR-10 and CIFAR-100 contained a notable share of test images that were near-duplicates of training images, so scores overstated true generalisation; they produced cleaned test sets. Lewis and colleagues (2021) found that a substantial portion of the test questions in several open-domain question-answering datasets had answers that also appeared in the training questions, and that models did much better on those overlapping questions than on new ones. Today the same worry applies to benchmarks that have leaked into web-scale training text ([[contamination]]).

**Independence as a design principle.** Schölkopf and colleagues (2021) argued that the causes of the world act through largely independent mechanisms, and that learning representations which reflect such independent factors may help models generalise and adapt ([[causality]]). Work on independent component analysis and "disentangled" representations tries to recover independent sources from mixed signals, though results show that this is impossible without extra assumptions.

**Measuring dependence.** Mutual information, distance correlation and kernel tests such as HSIC (Gretton and colleagues, 2005) detect non-linear dependence, and are used in feature selection and in checking whether a model's output relies on a sensitive attribute ([[feature-selection]], [[fairness]]).

**Open questions.** How to evaluate models when training data is a large, undisclosed slice of the internet and independence between train and test cannot be checked; how to build training and test sets for agents whose actions change the data they later see ([[feedback-loops]]); and whether learned representations can be made reliably independent along meaningful factors.

?? What did Barz and Denzler (2020) find about the CIFAR benchmarks?
- They contained no images at all.
- *Many test images were near-duplicates of training images, so test scores were somewhat optimistic.
- They were too small to train on.
- They were independent in every respect.
>> Test images that nearly repeat training images break the independence that a fair test relies on.

@@ correlation
say: Correlation measures how strongly, and in which direction, two quantities move together.
mixup: Correlation is not causation, and a correlation of zero does not mean "unrelated": it only means there is no straight-line link. A strong curved relationship can have a correlation near zero.
real: In 1973 the statistician Francis Anscombe published four small datasets, now called Anscombe's quartet. All four have almost identical averages, spreads, correlation (about 0.82) and best-fit line. Plotted, they look completely different: one is a neat line, one a curve, one a line with a single outlier, and one a vertical stack with a single point far away. He made the point that you should always look at a graph, not only at summary numbers.

## 1
Plot, for each day last summer, the temperature and the number of ice creams sold. Hot days have high sales; cold days have low ones. The dots drift from bottom-left to top-right. When one goes up, the other tends to go up. That tendency is **correlation**.

Other pairs move in opposite directions. The hotter the day, the fewer people buy hot soup. That is a negative correlation. And some pairs show no pattern at all: ice-cream sales and the number of cars passing a street in another town.

Correlation is a number between $-1$ and $+1$ that scores this tendency. Near $+1$: they rise and fall together. Near $-1$: one rises as the other falls. Near 0: no straight-line pattern.

A warning to keep in mind from the start. Two things that move together may have nothing to do with each other, or may both be driven by a third. Ice cream and drownings both rise in summer; ice cream does not cause drowning.

?? Ice-cream sales and drowning accidents both rise in the summer. What is the sensible conclusion?
- Ice cream causes drowning.
- Drowning makes people want ice cream.
- *Both are probably driven by something else, such as hot weather, so the link is not causal.
- The data must be wrong.
>> A shared cause, the weather, can produce a correlation between two things that do not affect each other.

## 2
**Covariance** measures whether two quantities tend to be above their averages at the same time ([[average]]):

$$\operatorname{Cov}(X, Y) = \mathbb{E}\big[(X - \mu_X)(Y - \mu_Y)\big].$$

If they are usually above or below their averages together, the products are mostly positive and the covariance is positive. If one is high when the other is low, it is negative. Its size depends on the units, which makes it hard to read.

**Correlation** fixes that by dividing by both standard deviations:

$$r = \frac{\operatorname{Cov}(X, Y)}{\sigma_X\,\sigma_Y}.$$

This always lies between $-1$ and $+1$ and has no units. At $\pm 1$ the points lie exactly on a straight line.

**Where you meet it.** Dashboards, picking inputs for a model ([[feature-selection]]), recommendation (users who rate alike), and finance (assets that move together). Correlated inputs are also the reason a model's coefficients can be unstable.

**What it is not.**

- **Not causation.** Something may cause both, one may cause the other in either direction, or it may be a coincidence ([[causality]]).
- **Not a measure of every kind of link.** It captures only straight-line (linear) association ([[independence]]).
- **Not resistant to outliers.** One extreme point can create or destroy a high correlation.
- **Not the slope.** A correlation of 0.9 says the points hug a line, not how steep it is.

**How to think about it.** Correlation is a [[similarity]] score for two lists of numbers: the cosine of the angle between them after subtracting their averages. That connects it to [[vector-spaces]], and to [[pca]], which hunts for the directions in which correlated features move together.

?? What does a correlation of 0 tell you?
- The two quantities are independent.
- *There is no straight-line relationship, though other kinds of relationship may exist.
- One causes the other.
- The data is missing.
>> Correlation only detects linear association; a curved relationship can have a correlation of zero.

## 3
**By hand.** Hours of revision $x = 1, 2, 3, 4, 5$ and test scores $y = 2, 4, 5, 4, 5$.

Averages: $\bar x = 3$, $\bar y = 4$. Deviations from the averages:

| $x$ | $y$ | $x - 3$ | $y - 4$ | product | $(x-3)^2$ | $(y-4)^2$ |
|---|---|---|---|---|---|---|
| 1 | 2 | $-2$ | $-2$ | 4 | 4 | 4 |
| 2 | 4 | $-1$ | 0 | 0 | 1 | 0 |
| 3 | 5 | 0 | 1 | 0 | 0 | 1 |
| 4 | 4 | 1 | 0 | 0 | 1 | 0 |
| 5 | 5 | 2 | 1 | 2 | 4 | 1 |
| **Sum** | | | | **6** | **10** | **6** |

- Sample covariance: $6/(5-1) = 1.5$.
- Correlation: $r = \dfrac{6}{\sqrt{10 \times 6}} = \dfrac{6}{7.746} \approx 0.775$.

A fairly strong positive link. A line through the points has slope $\operatorname{Cov}/\operatorname{Var}(x) = 6/10 = 0.6$ points per hour.

**Squaring.** $r^2 \approx 0.60$: about 60% of the variation in scores is accounted for by a straight-line link with hours.

**Where it misleads.** Take $x = -2, -1, 0, 1, 2$ and $y = x^2 = 4, 1, 0, 1, 4$. The points trace a perfect curve, yet the products $(x - 0)(y - 2)$ cancel out and $r = 0$.

?? For x = −2, −1, 0, 1, 2 and y = x², what is the correlation?
- +1
- −1
- *0
- 0.5
>> y is perfectly determined by x, but the relationship is a curve, and the positive and negative products cancel, so r = 0.

## 4
```python
import numpy as np
x = np.array([1, 2, 3, 4, 5.]); y = np.array([2, 4, 5, 4, 5.])
print(np.cov(x, y)[0, 1])       # 1.5   (sample covariance)
print(np.corrcoef(x, y)[0, 1])  # 0.7746
```

For a table, `df.corr()` in pandas returns the whole correlation matrix. For many features, plot it as a heatmap.

**Variants.**

| Measure | Detects | Notes |
|---|---|---|
| Pearson $r$ | Straight-line link | Sensitive to outliers |
| Spearman rank | Any steadily rising or falling link | Correlation of ranks; resists outliers |
| Kendall tau | Agreement of orderings | Good for small samples and ties |
| Distance correlation | Any dependence | Zero only if independent |
| Mutual information | Any dependence | Needs more data to estimate |

**Practical points.**

- **Look at the scatter plot** before trusting the number (Anscombe).
- **Beware range restriction**: correlation looks weaker if you only study part of the range, such as test scores among already selected applicants.
- **Multicollinearity**: strongly correlated inputs make a linear model's weights unstable, so a regularised model or dropping a feature may help ([[regularisation]], [[regression]]).
- **Many pairs**: among 1,000 random features, some pairs will correlate by chance ([[multiple-testing]]).
- **Confidence**: with few points, a high $r$ can be luck; check an interval ([[confidence-intervals]]).

**In machine learning.** The correlation matrix of features is the starting point of [[pca]]. A model can also latch on to a correlation that holds in training but not in use: a shortcut ([[generalisation]]).

?? Why can Spearman rank correlation be better than Pearson for data with a few extreme outliers?
- It ignores most of the data.
- *It works on ranks, so an extreme value counts only as "the largest", not by how large it is.
- It is always bigger.
- It measures causation.
>> Ranks limit the influence of any one extreme observation.

## 5
**Shortcuts.** Models readily exploit correlations that are convenient but not meaningful. Ribeiro and colleagues (2016) deliberately trained an image classifier on a small set in which every wolf photo had snow, and showed that their explanation method exposed that it was mainly detecting snow in the background, not the animal. Beery, Van Horn and Perona (2018) found that animal classifiers trained on camera-trap photos from some locations did worse at new locations, since they had partly learned the background. Geirhos and colleagues (2020) described this wider pattern as "shortcut learning" ([[generalisation]], [[explain-predictions]]).

**Learning what stays the same.** Arjovsky and colleagues (2019) proposed invariant risk minimisation: look for predictors whose relationship to the outcome holds across different environments, in the hope of keeping causal links and dropping spurious ones. Later work has shown this is hard to achieve in practice.

**Beyond straight lines.** Székely, Rizzo and Bakirov (2007) introduced distance correlation, which is zero only if two variables are independent. Mutual information plays a similar role in learned representations ([[information-gain]]).

**Correlation and causation.** Pearl's framework separates seeing from doing: observing that X goes with Y is different from intervening on X ([[causality]]). Large models learn mainly from observational data, so they absorb correlations, including social stereotypes ([[data-bias]], [[fairness]]).

**Open questions.** Whether models can learn causal structure from data plus a few interventions; how to detect shortcuts automatically; and how to build evaluations that separate reasoning from pattern matching.

?? What did Ribeiro and colleagues (2016) show with the wolf and husky example?
- Huskies are better at snow.
- *A classifier that seemed accurate was relying on snow in the background, a correlation unrelated to the animal.
- Wolves cannot be classified.
- Pictures cannot be used to train models.
>> The model had learned a spurious cue that happened to match the labels in its training data.

@@ dist-zoo
say: Chance tends to take a few familiar shapes: counts of heads, arrivals per hour, waiting times, bell curves and long tails, each fitting a particular kind of situation.
mixup: The bell curve is not the default shape of everything. Counts, waiting times and money follow other shapes, and assuming a bell curve where the tails are heavy can badly understate the chance of extreme events.
real: In 1898 the statistician Ladislaus Bortkiewicz studied deaths from horse kicks in the Prussian cavalry: 14 army corps over 20 years, 280 corps-years in all. There were 196 deaths, about 0.7 per corps per year. The numbers of corps-years with 0, 1, 2, 3 and 4 deaths matched the pattern now called the Poisson distribution, a rule for counts of rare events, remarkably well. It became the textbook example of the distribution.

## 1
Think of a zoo, but for chance. Each cage holds one common pattern, and you learn to recognise them.

- **Coin-flip counts.** Flip a coin ten times and count the heads. Five is most common, and ten heads or none at all are very rare.
- **Arrivals.** Count the phone calls a help desk gets each hour. Usually a few; occasionally none, occasionally many, with no memory between hours.
- **Waiting times.** The gap between one call and the next. Short gaps are common and long gaps are rare.
- **Bell curves.** The heights of adults. Most people near the middle, very few far from it on either side.
- **Long tails.** Incomes, city sizes, how often words are used. Most values are small, but a few are enormous.

Each pattern comes from a particular way the world works. If you know which situation you are in, you know which shape to expect.

?? Which shape fits "the number of emails arriving in one hour"?
- A bell curve of heights.
- *A count of random arrivals, where the mean number per hour sets the whole pattern.
- A long tail of incomes.
- A perfectly flat line.
>> Independent random arrivals produce a pattern called the Poisson distribution.

## 2
A [[distribution]] says how likely each value of a [[random-variables|random variable]] is. A handful of families cover most real situations.

| Family | Situation | Example |
|---|---|---|
| **Bernoulli** | One yes/no event with chance $p$ | A user clicks or does not |
| **Binomial** | Number of yeses in $n$ independent tries | Heads in 10 flips; errors in 100 test cases |
| **Poisson** | Count of independent events in a fixed time or space | Calls per hour; typos per page |
| **Exponential** | Waiting time between such events | Time until the next call |
| **Normal (Gaussian)** | A sum of many small independent effects | Measurement error; adult height ([[gaussian]], [[clt]]) |
| **Log-normal** | A product of many small effects; always positive | Incomes, file sizes, response times |
| **Power law (Pareto, Zipf)** | A heavy tail: a few huge values | Word frequency, city sizes, wealth |
| **Uniform** | Everything equally likely | A fair die; a random start |

**Where you meet it.** Forecasting demand (counts), reliability (waiting times to failure), banking risk (heavy tails), language (word frequencies follow a power law, which shapes tokenisation and vocabulary: [[tokens]]).

**What it is not.** A model, not a fact. Real data is never exactly any of these; the question is whether a family is close enough to be useful.

**How to think about it.** Choosing the family is choosing your assumption about how the data was generated, and your loss function follows from it ([[mle]]): a normal assumption leads to squared error; a Poisson assumption leads to the loss used for counts ([[glm]]). So the zoo links [[distribution]] (the general idea) to the models that use each shape, and to [[conjugate-priors]] (convenient pairings for Bayesian updating).

?? Which family suits the time you wait for the next customer, when customers arrive randomly and independently?
- Binomial
- *Exponential
- Uniform
- Normal
>> Waiting times between independent random arrivals follow an exponential distribution.

## 3
**A coin, ten flips (binomial).** The chance of exactly $k$ heads is $\binom{10}{k}\,0.5^{10}$. For $k = 7$: $\binom{10}{7} = 120$, so $P = 120/1024 \approx 0.117$. For $k = 5$ it is $252/1024 \approx 0.246$.

**A help desk (Poisson).** On average $\lambda = 3$ calls per hour. The chance of exactly $k$ calls is $e^{-\lambda}\lambda^k / k!$:

| Calls $k$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Probability | 0.050 | 0.149 | 0.224 | 0.224 | 0.168 | 0.101 |

For instance, $P(0) = e^{-3} \approx 0.0498$ and $P(2) = e^{-3} \times 9/2 \approx 0.224$. The chance of a quiet hour with no calls is about 5%. A Poisson distribution has its variance equal to its mean (here both 3).

**Waiting for the next call (exponential).** If calls arrive at 3 per hour, the mean wait is 20 minutes. The chance of waiting more than 30 minutes (0.5 hour) is $e^{-3 \times 0.5} = e^{-1.5} \approx 0.223$. The exponential has no memory: having already waited 10 minutes does not change how long you can expect to wait.

**A long tail.** If the sizes of cities follow a power law, the largest few contain a huge share of all residents, and the average is dominated by rare giants. A plain average of such data is a poor summary.

?? A help desk averages 3 calls per hour. What is the chance of an hour with no calls?
- About 50%
- About 22%
- *About 5%
- About 0.1%
>> The Poisson chance of zero is e to the power minus 3, about 0.05.

## 4
```python
from scipy import stats
print(stats.binom.pmf(7, 10, 0.5))        # 0.117
print(stats.poisson.pmf(range(6), 3))     # 0.050 0.149 0.224 0.224 0.168 0.101
print(stats.expon.sf(0.5, scale=1/3))     # P(wait > 0.5 h) = 0.223
```

**Matching data to a family.**

| Symptom | Likely issue | Try |
|---|---|---|
| Counts whose variance is much larger than the mean | Overdispersion; clumping | Negative binomial |
| Many zeros | Zero inflation | Zero-inflated models |
| Positive, right-skewed | Multiplicative effects | Log-normal; model log values |
| Extreme values far beyond a normal fit | Heavy tail | Student-$t$, Pareto; check the tail separately |
| Values between 0 and 1 | A proportion | Beta distribution |
| Several peaks | Mixed groups | Mixture model ([[gmm]]) |

**Checking a fit.** Plot a histogram against the fitted curve; use a QQ plot (data quantiles against model quantiles); compare log-likelihoods or AIC. A good fit near the middle may hide a bad one in the tail, where risk lives.

**In AI.** The noise assumption in a regression model; categorical distributions for next tokens ([[next-token]]); Dirichlet priors in [[topic-models]]; Poisson loss for count targets; the Zipf pattern of word frequencies, which makes a few tokens extremely common and most very rare ([[tokeniser]]).

**Pitfalls.** Fitting a normal curve to heavy-tailed returns and calling a crash "impossible"; using a Poisson model when events cluster; fitting a power law by drawing a straight line on a log-log plot, which can mislead.

?? Count data has a variance much larger than its mean. What does that suggest?
- A Poisson model fits perfectly.
- *The counts are overdispersed, so a model such as the negative binomial may fit better.
- The data is normally distributed.
- The data must have errors.
>> A Poisson distribution forces variance equal to the mean, so a much larger variance signals clumping.

## 5
**Are heavy tails everywhere?** Clauset, Shalizi and Newman (2009) showed that many claimed power laws in real data, found by drawing a straight line on a log-log plot, are not well supported when tested properly; some are better described by other heavy-tailed shapes. Careful testing of tail claims remains difficult because the tail is where there is least data.

**Language and scale.** The frequency of words in text follows a Zipf-like law, which affects vocabulary design and how models handle rare words ([[tokens]], [[multilingual]]). Kaplan and colleagues (2020) found that the loss of language models falls as a power law in model size, data and compute, a pattern behind the planning of large training runs ([[scaling]]).

**Heavy tails in training.** Simsekli, Sagun and Gurbuzbalaban (2019) argued that the noise in stochastic gradients in deep networks is heavy-tailed and not Gaussian, which changes how we should think about how training escapes poor solutions ([[sgd]]).

**Distributions inside models.** Generative models start from a simple distribution (usually Gaussian noise) and learn to transform it into the data's distribution ([[generative]], [[diffusion]]). Choosing the wrong family for outputs, such as a single Gaussian for a target with several peaks, gives blurry averages ([[gmm]]).

**Open questions.** How to pick distributional assumptions automatically and know when they fail; how to model extremes with little data; and how to make AI risk systems respect tails, since a model that fits the middle well can still be badly wrong about rare events.

?? What did Clauset, Shalizi and Newman (2009) show about power laws?
- All real data follows a power law.
- *Many claimed power laws are not supported once tested properly, so a straight line on a log-log plot is not enough.
- Power laws never occur.
- Power laws only occur in physics.
>> A straight-looking log-log plot can arise from other heavy-tailed shapes, so statistical testing is needed.

@@ densities
say: For quantities that can take any value in a range, probability sits in areas under a curve rather than at single points, and the curve is called a probability density.
mixup: A density is not a probability. Its height can be bigger than 1, and the chance of any exact value is zero. Only areas under the curve, over ranges, are probabilities.
real: In 1956 Murray Rosenblatt, and in 1962 Emanuel Parzen, published the idea behind what is now called kernel density estimation: place a small smooth bump on each data point and add the bumps up to get a smooth estimate of the underlying density. It is still one of the first tools people reach for to see the shape of a dataset, and it is a close ancestor of the idea of learning densities with neural networks.

## 1
Suppose you measure the heights of a thousand adults. The chance that someone is *exactly* 170.000000 cm is essentially zero, because you can always measure more finely. But the chance that someone is between 169 and 171 cm is quite sensible.

So with continuous things, we stop asking about single points and ask about ranges. A good way to see this is a histogram: stack the people into bins, and the tall bins show where most people are. Make the bins thinner and thinner, and the bar tops trace a smooth curve.

That smooth curve is the **probability density**. The *area* under it between two heights tells you the share of people in that range. Tall parts of the curve are where values are crowded; low parts are where they are rare.

The whole area under the curve is exactly 1, because everybody has some height.

?? On a density curve, what does the area under the curve between 160 cm and 170 cm represent?
- The tallest point in that range.
- *The probability of a value falling between 160 and 170.
- The number 1.
- The average height.
>> For continuous quantities, probability is the area over a range.

## 2
For a continuous [[random-variables|random variable]] $X$, the **probability density function** $f(x)$ is the curve such that the probability of landing in a range is the [[integrals|area]] under it:

$$P(a \le X \le b) = \int_a^b f(x)\,dx, \qquad \int_{-\infty}^{\infty} f(x)\,dx = 1.$$

Two things surprise newcomers.

- **A density can exceed 1.** Only the area has to total 1. If all the probability is squeezed into a range of width 0.25, the density there is 4.
- **A single point has probability zero.** $P(X = x) = 0$. The density tells you where values are *relatively* crowded, so $f(x)\,\Delta x$ is approximately the chance of landing in a thin slice of width $\Delta x$ around $x$.

**Where you meet it.** Every continuous model of uncertainty: the bell curve ([[gaussian]]), noise in measurements, anomaly detection (a point where the density is very low is unusual: [[anomaly]]), and image and sound generators that learn a density over pictures or waveforms ([[generative]]).

**What it is not.** Not a probability, not a histogram (though a histogram estimates one), and not a probability *mass* function, which is for separate values such as die rolls ([[distribution]]).

**How to think about it.** A density is a distribution made for smooth quantities, and the integral is what turns it back into probabilities. That is why it needs [[distribution]] (the general idea) and [[integrals]] (area). It leads on to the [[gaussian]], the most important density, and to [[change-of-variables]], which says how a density changes when you transform the variable (the key step in flow-based generative models).

?? A density takes the value 4 over a range of width 0.25 and 0 elsewhere. Is that allowed?
- No, densities must be below 1.
- *Yes, because the total area, 4 × 0.25 = 1, is what must equal 1.
- No, densities cannot be constant.
- Only if the width is 1.
>> Density height can exceed 1; the area under the whole curve must be 1.

## 3
**A uniform density.** Suppose $X$ is equally likely anywhere between 0 and 2. The total width is 2, so the height must be $1/2 = 0.5$ for the area to be 1. Then $P(0.5 \le X \le 1.5) = 0.5 \times 1 = 0.5$.

**A bell curve.** Heights have mean 170 cm and standard deviation 10 cm. The density at the middle is

$$f(170) = \frac{1}{10\sqrt{2\pi}} \approx 0.0399.$$

That is *not* a probability: it is a probability per centimetre. A 2 mm slice (0.2 cm) around 170 holds about $0.0399 \times 0.2 \approx 0.008$, or 0.8% of people.

For ranges, use the bell curve's known areas ([[gaussian]]):

| Range | Probability |
|---|---|
| 160 to 180 cm (within 1 sd) | about 0.68 |
| 150 to 190 cm (within 2 sd) | about 0.95 |
| above 190 cm | about 0.023 |

**Turning data into a density.** Given five heights, the kernel idea puts a small bell-shaped bump at each one, and averages the bumps. The result is a smooth curve with its tall parts where the data is crowded. The width of each bump (the bandwidth) controls smoothness: too narrow and the curve is spiky, too wide and it hides structure.

**Spot the error.** Saying "the chance that a person is exactly 170 cm is 0.0399" mixes up a density with a probability. The right statement is that the density at 170 is 0.0399 per cm.

?? A density curve has height 0.04 at 170 cm. Which statement is correct?
- 4% of people are exactly 170 cm.
- *About 0.04 of the probability lies in each centimetre near 170 cm, approximately.
- The chance of 170 cm is 0.96.
- The density must be a mistake.
>> The density is a probability per unit of the variable, so multiplying by a small width gives an approximate chance.

## 4
```python
import numpy as np
from scipy import stats, integrate

norm = stats.norm(loc=170, scale=10)
print(norm.pdf(170))                         # 0.0399, a density
print(norm.cdf(180) - norm.cdf(160))         # 0.6827, a probability
print(integrate.quad(norm.pdf, 160, 180)[0]) # same, by numerical integration

x = np.random.default_rng(0).normal(170, 10, 1000)
kde = stats.gaussian_kde(x)                  # kernel density estimate
print(kde(170))
```

**Log densities.** In machine learning, you almost always work with $\log f(x)$. Densities of high-dimensional data are products of many small numbers, which underflow; their logs are sums ([[exp-log]]). The log density is the "log-likelihood" that [[mle|maximum likelihood]] maximises.

**Comparing models.** Report **bits per dimension** or negative log-likelihood on held-out data. For images, pixel values are separate integers, so a density over them needs care: add small noise ("dequantisation") so that the continuous model is compared fairly with the discrete data (Theis, van den Oord and Bethge, 2016).

**Estimating densities.**

| Method | Idea | Weak point |
|---|---|---|
| Histogram | Count in bins | Edges and bin width matter |
| Kernel density estimate | A bump on every point | Fails in high dimensions ([[curse-dim]]) |
| Mixture of Gaussians | A few bumps with learned centres | Needs a good number of components ([[gmm]]) |
| Normalising flow | Transform simple noise exactly | Needs an invertible network |
| Diffusion or score model | Learn the slope of $\log f$ | Likelihood harder to evaluate |

**Pitfalls.** A model can give a very high density at a spike (a tiny region with a huge value), which inflates likelihood without being useful; and comparing densities across different units or scalings is meaningless unless you account for the change of variable ([[change-of-variables]]).

?? Why do practitioners work with log densities?
- Logs make densities negative on purpose.
- *Products of many small densities underflow, while sums of their logs are stable and are exactly what maximum likelihood uses.
- Logs remove the need for data.
- Logs make densities probabilities.
>> The log turns a tiny product into a manageable sum.

## 5
**Learning densities.** The central task of generative modelling is to learn a density over data such as images, sound or text ([[generative]]). Normalising flows (Rezende and Mohamed, 2015) transform a simple density through a chain of invertible steps, using the change-of-variables rule to compute exact likelihoods ([[flows]]). Hyvarinen (2005) introduced score matching, which learns the *gradient of the log density* and so avoids computing the normalising constant. Song and Ermon (2019) and Ho, Jain and Abbeel (2020) turned this into the diffusion models behind modern image generators ([[diffusion]], [[flow-matching]]).

**Densities can mislead.** Nalisnick and colleagues (2019) found that deep generative models trained on one image dataset could give higher density to images from a different, unrelated dataset, so a high likelihood does not by itself mean "this looks like my training data". That undermined the simple idea of detecting unusual inputs by thresholding the density ([[anomaly]]).

**High dimensions.** In very high dimensions, probability mass sits in a thin shell, not around the peak of the density, so typical samples are not near the highest-density points. The mathematics of density in thousands of dimensions is counterintuitive ([[curse-dim]]).

**Open questions.** How to learn accurate densities for text, images and video jointly; how to evaluate generative models when likelihood and sample quality disagree; and how to detect inputs that a model should not trust ([[uncertainty]]).

?? What did Nalisnick and colleagues (2019) find about deep generative models?
- They always assign low density to unfamiliar images.
- *They can assign higher density to images from an unrelated dataset than to their own training data.
- They cannot compute densities.
- They need no training data.
>> A high density is not a reliable sign of familiar data, so thresholding likelihood can fail as an anomaly detector.

@@ integrals
say: An integral adds up infinitely many tiny pieces, and the most familiar example is finding the area under a curve.
mixup: An integral is not just "the opposite of a derivative" in a formula you memorise. It is a running total of tiny slices, and the link to derivatives is a discovery, not a definition. Many useful integrals have no neat formula and must be estimated numerically.
real: In the third century BC Archimedes found the area of a slice of a parabola, the region between the curve and a straight chord. He showed it equals four thirds of the area of the triangle with the same base and the same top point, by filling the region with ever smaller triangles and adding them up. It is one of the earliest uses of the idea behind the integral, two thousand years before calculus had a name.

## 1
How would you find the area of a field with a curved edge? Lay a grid of one-metre squares over it and count the squares. Squares that sit wholly inside count as one. Edge squares are awkward, so your count is a little off. Now use smaller squares, 10 cm across. The count gets better, since the awkward edge squares cover less. Smaller still, and better again.

Keep going in your imagination: squares thinner and thinner, more and more of them, until the leftover error vanishes. The total area you approach is the **integral**.

It works for more than fields. If a car's speed changes all the time, how far did it go? Cut the trip into tiny moments. In each, the speed is nearly steady, so distance is speed times a tiny time. Add up all those tiny distances. That total is also an integral.

So an integral is a patient adding-up of many small slices, taken to the limit where the slices become infinitely thin.

?? How does the grid-of-squares estimate of an area improve?
- By using larger squares.
- *By using smaller squares, so the leftover error at the curved edge shrinks.
- By counting only the squares fully outside.
- It cannot be improved.
>> Thinner slices follow the curve more faithfully, so their total approaches the true area.

## 2
The **integral** of a [[function]] $f$ from $a$ to $b$ is the area between its graph and the horizontal axis, counting area above the axis as positive and area below it as negative:

$$\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i)\,\Delta x, \qquad \Delta x = \frac{b-a}{n}.$$

The sum adds up thin rectangles of height $f(x_i)$ and width $\Delta x$. The integral is what that sum approaches as the rectangles become infinitely thin.

**The link to derivatives.** The two ideas undo each other. If $F$ has [[derivative]] $f$, then $\int_a^b f(x)\,dx = F(b) - F(a)$. So when you can find $F$, you can skip the adding. That is the big discovery of calculus.

**Where you meet it.** Probabilities for continuous quantities are areas under a density ([[densities]]). The expected value of a random variable is an integral. The area under a ROC curve, the total of a rate over time, and the energy used by a device are integrals too.

**What it is not.** Not always computable by a formula: the area under the bell curve has no simple closed expression, which is why we use tables and computers. And it is not the same as a sum, though in practice computers replace integrals with sums.

**How to think about it.** The integral turns "how much per unit" into "how much in total". It is the tool that makes [[densities]] work (a density is a rate of probability per unit), links to [[derivative]] as its inverse, and appears in the [[fourier|Fourier transform]] (adding up waves). When an integral is too hard, we estimate it by sampling ([[monte-carlo]]).

?? If a car's speed is given as a function of time, what does the integral of speed over the trip give?
- The car's top speed.
- *The total distance travelled.
- The average acceleration.
- The fuel used per kilometre.
>> Adding up speed times tiny time steps gives distance.

## 3
**Area under $y = x^2$ from 0 to 3.** Cut the interval into pieces and add up rectangles.

With $n = 3$ pieces, each of width 1:

- Left-hand heights ($x = 0, 1, 2$): $0 + 1 + 4 = 5$, so area $\approx 5$. Too small, since the curve is rising.
- Right-hand heights ($x = 1, 2, 3$): $1 + 4 + 9 = 14$. Too big.
- Mid-points ($x = 0.5, 1.5, 2.5$): $0.25 + 2.25 + 6.25 = 8.75$. Close.

With $n = 6$ pieces of width 0.5 and right-hand heights: $(0.25 + 1 + 2.25 + 4 + 6.25 + 9) \times 0.5 = 22.75 \times 0.5 = 11.375$. With left-hand heights: $13.75 \times 0.5 = 6.875$.

The two sandwich the truth, and the gap halves when the pieces halve (from $14 - 5 = 9$ to $11.375 - 6.875 = 4.5$). As $n$ grows they close in on 9.

**The exact answer.** An antiderivative of $x^2$ is $F(x) = x^3/3$. So

$$\int_0^3 x^2\,dx = \frac{3^3}{3} - \frac{0^3}{3} = 9.$$

**Probability as area.** For a uniform density of height $0.5$ on $[0, 2]$, $\int_{0.5}^{1.5} 0.5\,dx = 0.5 \times 1 = 0.5$: a rectangle's area.

**Signed area.** $\int_{-1}^{1} x\,dx = 0$: the area below the axis on the left cancels the area above it on the right.

?? Using left-hand rectangles gives 5 and right-hand rectangles gives 14 for the area under x² from 0 to 3. What does the exact area, 9, tell you about them?
- Both estimates are too small.
- *The true area lies between them, since the curve is rising.
- Both are too large.
- They are both exactly right.
>> For an increasing curve, left-hand rectangles undershoot and right-hand rectangles overshoot.

## 4
```python
import numpy as np
from scipy import integrate

f = lambda x: x**2
print(integrate.quad(f, 0, 3))            # (9.0, 1e-13): value and error estimate

x = np.linspace(0, 3, 7)                   # trapezoid rule on 6 slices
print(integrate.trapezoid(f(x), x))        # 9.125

rng = np.random.default_rng(0)             # Monte Carlo: average height times width
print(3 * f(rng.uniform(0, 3, 100_000)).mean())   # about 9.0
```

**Methods and when to use them.**

| Method | Idea | Good for |
|---|---|---|
| Rectangles, trapezoids | Add thin slices | Quick checks; data on a grid |
| Simpson's rule | Fit parabolas to slices | Smooth functions |
| Gaussian quadrature | Few cleverly placed sample points | Smooth, one-dimensional integrals |
| Monte Carlo | Average random samples | High dimensions ([[monte-carlo]]) |
| Quasi-Monte Carlo | Evenly spread points | Moderate dimensions |
| Laplace approximation | Fit a bell curve to a peak | Bayesian models ([[bayes]]) |

**The curse of dimension.** A grid with 100 points per axis needs $100^d$ evaluations in $d$ dimensions: 10 billion in 5 dimensions, and hopeless in 100 ([[curse-dim]]). Monte Carlo's error shrinks as $1/\sqrt n$ whatever the dimension, which is why it dominates machine learning.

**Integrals in ML.**

- The normalising constant of a probability model, $\int f(x)\,dx$, is the hard part of most Bayesian and energy-based models ([[energy-models]]).
- Expected loss over a data distribution, approximated by averaging over a minibatch ([[sgd]]).
- The area under a curve as a metric ([[roc-auc]]), computed with the trapezoid rule.
- Evidence terms such as the denominator in [[bayes|Bayes' theorem]].

**Failure modes.** Spikes between sample points missed by a coarse rule; integrals that diverge (heavy tails with infinite averages); cancellation of large positive and negative parts; and using a grid where the integrand needs adaptive refinement.

?? Why is Monte Carlo preferred over grid methods for integrals in 100 dimensions?
- Grids give the wrong answer in every dimension.
- *Grid cost grows exponentially with dimension, while Monte Carlo's error shrinks as 1 over the square root of the samples whatever the dimension.
- Monte Carlo is always exact.
- Grids need random numbers.
>> A grid with 100 points per axis needs 100 to the power d points; sampling does not.

## 5
**Integrals as the bottleneck.** Bayesian inference, probabilistic models and generative models all hit an integral that cannot be done in closed form: the evidence, the normalising constant, an expectation over a latent variable ([[bayesian-ml]], [[mcmc]], [[vae]]). Much of the history of machine learning is a series of tricks for avoiding these integrals: variational bounds, sampling, and score matching, which learns the slope of a density so that its total never has to be computed ([[densities]]). O'Hagan (1991) proposed Bayesian quadrature, which treats the integrand itself as unknown and models it with a Gaussian process, using far fewer evaluations when each is expensive ([[gaussian-processes]]).

**Attribution as a path integral.** Sundararajan, Taly and Yan (2017) defined "integrated gradients": to explain a prediction, add up the gradient of the output along a straight path from a neutral baseline input to the actual input. The method is built to satisfy axioms such as the attributions summing to the difference in output ([[saliency]]).

**Continuous-depth networks.** Chen and colleagues (2018) treated a network's layers as steps of an ordinary differential equation and trained it by integrating, with an ODE solver choosing how many steps to take ([[flows]]). The idea is the ancestor of continuous-time generative models such as flow matching ([[flow-matching]]).

**Open questions.** Cheap, reliable estimates of high-dimensional integrals with guarantees; handling integrals where each evaluation is a huge neural-network run; and designing models whose integrals can be computed exactly without sacrificing flexibility.

?? What did Sundararajan, Taly and Yan (2017) propose with integrated gradients?
- Removing gradients from training.
- *Explaining a prediction by adding up gradients along a path from a baseline input to the actual input.
- Replacing integrals with sums of random numbers.
- A new activation function.
>> The accumulated gradient along the path attributes the change in output to the input features.

@@ markov
say: A Markov chain is a process in which what happens next depends only on where you are now, not on how you got there.
mixup: A Markov chain does not mean the past is irrelevant to the world. It means the present state already contains whatever from the past matters. If you describe the state too thinly, the process stops being Markov; a richer description can restore it.
real: In 1913 the Russian mathematician Andrey Markov counted vowels and consonants in the first 20,000 letters of Pushkin's verse novel Eugene Onegin. He showed that the chance of a vowel depends on whether the previous letter was a vowel or a consonant, and he modelled the sequence as a chain in which each letter depends on only the one before. His aim was to show that the law of large numbers still holds when events are linked, which was a point of dispute at the time.

## 1
You are playing a board game with a dice and a token. Where does your token go next? It depends on where it is now and on the dice, and on nothing else. It does not matter how you arrived at your square, whether by a long route or a short one. Only the current square counts.

That "only now matters" rule is the heart of a **Markov chain**. Think of the weather as another example, in a simple model: if today is sunny, tomorrow is probably sunny, but there is a chance of rain. If today is rainy, tomorrow is more likely rainy. The model does not need last week's weather. Today's weather is enough.

A Markov chain is a set of states with chances of moving between them. Draw the states as dots and the moves as arrows labelled with their chances, and you have a map for a random journey.

Many things are described this way: a gambler's fortune, a person surfing the web by clicking links, words in a sentence when you only look at the previous word.

?? In a Markov chain, what do you need to predict the next state?
- The entire history of the chain.
- *Only the current state.
- Only the first state.
- A list of all states ever visited.
>> The defining property is that the future depends on the past only through the present.

## 2
A **Markov chain** is a sequence of random states $X_0, X_1, X_2, \dots$ such that

$$P(X_{t+1} \mid X_t, X_{t-1}, \dots, X_0) = P(X_{t+1} \mid X_t).$$

That is a statement about [[conditional|conditional probability]]: given the present, the past adds nothing. All the chances are collected in a **transition matrix** $P$, where entry $P_{ij}$ is the chance of moving from state $i$ to state $j$. Each row adds up to 1. As a picture, it is a [[graphs|graph]] whose arrows carry those chances.

**Where you meet it.**

- **Text**: a model that picks the next word from the previous word.
- **Ranking web pages**: PageRank imagines a surfer clicking random links; a page's importance is how often the surfer lands there in the long run.
- **Sampling**: MCMC methods build a chain whose long-run behaviour matches a distribution you want to sample from ([[mcmc]]).
- **Decisions**: [[mdp|Markov decision processes]] add actions and rewards, the foundation of reinforcement learning.
- **Hidden states**: speech and biology models where the state is not directly seen ([[hmm]]).

**What it is not.** It is not a claim that the real world forgets. It is a modelling choice: you decide what to include in the "state". If today's weather alone is not enough, include yesterday's too, and the longer state is Markov again.

**How to think about it.** A Markov chain is a [[graphs|graph]] plus [[conditional]] probabilities. After many steps, many chains settle into a **stationary distribution**, the fraction of time spent in each state, which does not depend on where you started. That long-run behaviour is the useful thing.

?? Each row of a transition matrix adds up to 1. Why?
- Because the rows are sorted.
- *From any state, the chance of going somewhere must total 100%.
- Because the matrix is square.
- Because the columns are probabilities.
>> The next state has to be one of the states, so the chances out of each state sum to 1.

## 3
**A weather chain.** Two states: Sunny (S) and Rainy (R). After a sunny day, 80% sunny and 20% rainy. After a rainy day, 40% sunny and 60% rainy.

$$P = \begin{pmatrix} 0.8 & 0.2 \\ 0.4 & 0.6 \end{pmatrix}$$

**Two days ahead, starting sunny.** Sum over tomorrow's weather:

- $P(\text{S in 2 days}) = 0.8 \times 0.8 + 0.2 \times 0.4 = 0.64 + 0.08 = 0.72$
- $P(\text{R in 2 days}) = 0.8 \times 0.2 + 0.2 \times 0.6 = 0.16 + 0.12 = 0.28$

That is the first row of $P^2$ (matrix multiplied by itself, [[matrix]]). In general, $P^n$ gives the chances after $n$ steps.

**The long run.** Let $\pi_S$ and $\pi_R$ be the long-run fractions of sunny and rainy days. In balance, flows into S equal flows out:

$$\pi_S = 0.8\,\pi_S + 0.4\,\pi_R \;\Rightarrow\; 0.2\,\pi_S = 0.4\,\pi_R \;\Rightarrow\; \pi_S = 2\pi_R.$$

With $\pi_S + \pi_R = 1$: $\pi_S = 2/3$, $\pi_R = 1/3$. Whatever the starting weather, in the long run about two days in three are sunny. The settling is quick: starting from a sunny day, the chance of sun after 4 days is already about 0.675.

**Text as a chain.** From "the cat sat on the mat. the cat ate the fish." count what follows "the": cat (2), mat (1), fish (1). So $P(\text{cat} \mid \text{the}) = 2/4 = 0.5$. Generating text means walking along the chain.

?? In the weather chain (sunny to sunny 0.8, rainy to sunny 0.4), what is the long-run fraction of sunny days?
- 0.5
- 0.6
- *2/3
- 0.8
>> Balance gives 0.2 times the sunny share equal to 0.4 times the rainy share, so sunny is twice as common: 2/3.

## 4
```python
import numpy as np
P = np.array([ [0.8, 0.2], [0.4, 0.6] ])
print(np.linalg.matrix_power(P, 2)[0])        # [0.72 0.28]
vals, vecs = np.linalg.eig(P.T)                # stationary distribution
pi = vecs[:, np.argmax(vals.real)].real
print(pi / pi.sum())                           # [0.667 0.333]

rng = np.random.default_rng(0)                 # simulate a journey
s, path = 0, []
for _ in range(10):
    s = rng.choice(2, p=P[s]); path.append(s)
```

**Properties to check.**

- **Irreducible**: every state can reach every other.
- **Aperiodic**: the chain does not lock into a fixed cycle.
- If both hold (and the state space is finite), there is one stationary distribution, and the chain converges to it from any start.

**PageRank.** Treat pages as states and links as transitions. To avoid dead ends, with probability 0.15 the surfer jumps to a random page (damping factor 0.85). The stationary distribution of this chain ranks pages by importance, and can be found by repeated multiplication ("power iteration") on a graph with billions of nodes ([[graphs]]).

**Language models and the Markov property.** A model that sees only the previous $k$ tokens is a Markov chain over windows of length $k$ ([[n-grams]]). A transformer with a long context is also Markov if you define the state as the whole context window, but that state space is astronomically large, which is why we cannot write down its transition matrix.

**Pitfalls.** Assuming the Markov property when the state omits something important (it will then underperform); chains that mix very slowly, so samples stay correlated ([[mcmc]]); and transition matrices with tiny probabilities that need log-space arithmetic.

?? Why are language models with a long context window hard to describe with an explicit transition matrix?
- Because they are not probabilistic.
- *The state is the whole recent context, so the number of possible states is astronomically large.
- Because they have no states.
- Because transition matrices cannot be multiplied.
>> With a vocabulary of tens of thousands and thousands of tokens of context, the number of states far exceeds what can be listed.

## 5
**Markov and language.** Shannon (1948) generated text from Markov approximations to English, using letter pairs and word pairs, and showed that higher-order approximations look progressively more like real text. Bengio and colleagues (2003) replaced counting with a neural network that could generalise across similar contexts ([[language-model]], [[n-grams]]).

**Ranking.** Page, Brin, Motwani and Winograd (1999) described PageRank, the stationary distribution of a random surfer, which became the basis of Google's early ranking.

**Compressing the past into a state.** A recurrent network or state-space model carries a fixed-size state that is updated at each step, so the future depends on the past only through that state. Gu and Dao (2023) built Mamba, whose state is chosen selectively, as a challenger to attention, which instead keeps the whole history ([[ssm]], [[sequence-nets]]). This is the Markov idea turned into an architecture: how much of the past must the state keep?

**Agents.** Reinforcement learning assumes the state captures everything needed to choose well ([[mdp]]). When it does not, the problem becomes a partially observable one, and agents must keep a memory or belief ([[pomdp]]). Modern agents treat the conversation, tool results and notes as their state ([[agent-loop]]).

**Open questions.** What state a language model really carries in its hidden vectors and whether it can be read out; how to give models long-term memory that is both compact and sufficient; and how quickly chains used for sampling mix in the huge spaces of modern generative models.

?? What did Page, Brin, Motwani and Winograd (1999) describe?
- A method for compressing images.
- *PageRank, which ranks web pages by the long-run behaviour of a random surfer following links.
- A new programming language.
- A way to train recurrent networks.
>> The stationary distribution of the random surfer chain gives each page an importance score.

