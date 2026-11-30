@@ clt
say: The average of many independent things tends to form a bell curve, whatever the things themselves look like.
mixup: The central limit theorem is about averages and sums of many pieces, not about the data itself. Raw data does not become bell-shaped just because you have a lot of it. And it needs the pieces to be roughly independent and not wildly extreme.
real: Abraham de Moivre showed in the 1730s that the number of heads in many coin flips follows a bell-shaped curve. Pierre-Simon Laplace extended it in the early 1800s. In the late nineteenth century Francis Galton built a board of pegs, the quincunx, in which hundreds of balls fall through rows of pegs, bouncing left or right at random. The piles that collect at the bottom form a bell curve, a vivid picture of many small random pushes adding up.

## 1
Drop a marble through a board of pegs. At each peg it bounces left or right at random. After twenty rows it lands somewhere at the bottom. Where exactly is hard to say. Now drop a thousand marbles. They pile up in a smooth hill: most in the middle, fewer towards the edges, very few at the far ends.

Why a hill? To land far to the right, a marble would need to bounce right almost every time, which is rare. To land near the middle, it needs a mix of lefts and rights, which can happen in many ways. Many small random pushes add up, and the total is most often near the middle.

This works even if each push is odd-shaped. Add up many tiny random effects of any kind, and the total drifts into that same hill shape, the **bell curve**. That surprising fact is the **central limit theorem**.

?? Why does the pile of marbles at the bottom of the peg board form a hill?
- The board is built to make a hill.
- *Many middling combinations of left and right bounces are common, while extreme runs of one direction are rare.
- Marbles are attracted to the middle.
- Every marble lands in the same place.
>> Totals near the middle can come about in many ways; totals at the edges in very few.

## 2
The **central limit theorem** says: take many independent random quantities with the same distribution, with finite average $\mu$ and spread $\sigma$. Their sum, or their average, is approximately **normally distributed**, and the approximation gets better as the number $n$ grows, whatever the shape of the individual quantities ([[gaussian]]).

For the average $\bar X$ of $n$ of them:

$$\bar X \;\approx\; \mathcal N\!\left(\mu,\ \frac{\sigma^2}{n}\right).$$

The centre is the true average; the spread, $\sigma/\sqrt n$, is the standard error ([[sampling-distribution]]).

**Why it matters.** It explains why averages behave so predictably. You do not need to know the exact shape of your data to put error bars on an average of it. That is why surveys, A/B tests and benchmark scores can be summarised with a margin of error, and why the bell curve appears so often in nature: heights, errors in measurement and many other things are the sum of many small influences.

**What it is not.**

- It does not say the *data* is normal; it says *averages* of many pieces are.
- It does not work for pieces with no finite average or spread (extremely heavy tails).
- It does not work well for strongly dependent pieces ([[independence]]).
- "Large enough" depends on how skewed the data is; a few dozen is often fine, but extreme skew needs thousands.

**How to think about it.** Averages smooth out randomness. It joins [[sampling-stats]] (samples and populations) and [[gaussian]] (the bell curve) to [[sampling-distribution]] (the width of the curve of averages), and so to [[confidence-intervals]] and [[hypothesis-tests]].

?? What does the central limit theorem say about the average of many independent random quantities?
- It is always exactly equal to the true mean.
- *It is approximately bell-shaped, centred on the true mean, with spread shrinking as the sample grows.
- It is always much larger than the true mean.
- It has the same shape as the data.
>> The sampling distribution of an average approaches a normal curve around the true mean.

## 3
**Averaging dice.** One fair die has mean $\mu = 3.5$ and variance $35/12$, so $\sigma \approx 1.708$. The die is flat: each face equally likely, not bell-shaped at all.

Now average $n$ dice:

| Dice averaged $n$ | Standard error $\sigma/\sqrt n$ | Range holding about 95% of averages |
|---|---|---|
| 1 | 1.71 | 0.2 to 6.8 (but the real range is 1 to 6) |
| 4 | 0.85 | 1.8 to 5.2 |
| 30 | 0.31 | 2.9 to 4.1 |
| 100 | 0.17 | 3.2 to 3.8 |

The 95% ranges are $3.5 \pm 1.96\,\sigma/\sqrt n$. For $n = 30$: $3.5 \pm 0.61$.

**Check by the extreme.** With two dice, the chance of an average of 1 is $1/36$, while an average of 3.5 can happen in 6 of 36 ways. Already the middle is favoured.

**A skewed example.** Waiting times between calls follow a skewed shape, with mean 10 minutes and spread 10 minutes. The average of 100 waiting times has standard error $10/\sqrt{100} = 1$ minute, so 95% of such averages fall within about 8 to 12 minutes, even though single waits can be 30 minutes or more.

**Accuracy on a test set.** Each question is a 0 or a 1, which is as far from bell-shaped as can be. The average over 400 questions is nearly bell-shaped, centred on the true accuracy, with standard error $\sqrt{p(1-p)/400}$.

?? How does the spread of an average of independent measurements change when you use 100 times as many?
- It becomes 100 times smaller.
- *It becomes 10 times smaller.
- It is unchanged.
- It becomes 100 times larger.
>> The standard error is the spread of one measurement divided by the square root of n, and the square root of 100 is 10.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)
for n in [1, 2, 10, 100]:
    means = rng.exponential(scale=1.0, size=(100_000, n)).mean(axis=1)
    z = (means - 1.0) / (1.0 / np.sqrt(n))        # standardise
    skew = ((z**3).mean())
    print(n, round(skew, 2))                       # skewness falls towards 0 as n grows
```

Exponential data (waiting times) are strongly skewed. Averages of one are as skewed as the data (skewness 2); averages of 100 are nearly symmetric (skewness about 0.2).

**How fast does it converge?** The Berry-Esseen theorem bounds the largest gap between the true distribution of the standardised average and the normal curve by a constant (below 0.5) times $\rho / (\sigma^3 \sqrt n)$, where $\rho$ is the third absolute moment of the data. More skew means a larger $\rho$, so more data is needed.

**When it fails.**

| Situation | Why |
|---|---|
| Heavy tails with no finite variance | Averages do not settle. The average of Cauchy data has the same spread as a single observation, however many you take |
| Strong dependence | Fewer effectively independent pieces; the standard error is larger than the formula says |
| Small $n$ with skewed data | Normal approximation is poor; use the [[bootstrap]] or exact methods |
| Statistics other than averages (maximum, minimum) | They have their own limit shapes |

**Practical checks.** Simulate it. Resample your data ([[bootstrap]]) and look at a histogram of the averages: if it is roughly bell-shaped, the approximation is reasonable. Use a QQ plot for a sharper test.

**Typical rules of thumb.** About 30 points for mildly skewed data; more for proportions near 0 or 1, where you want $np$ and $n(1-p)$ both above about 10.

?? Why does the average of Cauchy-distributed data not settle down as you add more data?
- Because the sample is too large.
- *The distribution has no finite mean or variance, so the conditions of the central limit theorem are not met.
- Because the data is not random.
- Because Cauchy data is always bell-shaped.
>> Extreme values keep appearing and dominate the average, however many you collect.

## 5
**From pegs to proofs.** After de Moivre and Laplace, Lyapunov (early 1900s) and Lindeberg (1922) proved versions that hold for non-identical pieces. Modern versions cover weak dependence. For heavy tails with no finite variance, sums approach other limits called stable laws.

**Wide networks as Gaussians.** Neal (1996) showed that a network with one hidden layer, in the limit of infinite width and random weights, behaves like a Gaussian process, because the output is a sum of many independent contributions. Lee and colleagues (2018) extended this to deep networks ([[gaussian-processes]]). Jacot, Gabriel and Hongler (2018) showed that in the same limit, training by gradient descent follows a simple kernel, the neural tangent kernel, which gave theorists a tractable model of wide networks. Real networks of finite width depart from it, and the way they learn features is where the theory is incomplete.

**Evaluation.** The theorem justifies error bars on benchmark scores ([[sampling-distribution]], [[evals]]), but benchmarks with a few hundred clustered questions, or with scores close to 0 or 100%, stretch it. Careful intervals use exact or resampling methods ([[confidence-intervals]]).

**Open questions.** How well do central-limit methods describe training noise and rare failure modes of models, where tails are heavy ([[dist-zoo]])? When can averages over dependent, repeated or adaptively collected data (as in agents) be trusted? And how far can the infinite-width picture be pushed to explain the finite networks that people actually train?

?? What did Neal (1996) show about neural networks?
- Networks of any width are exactly Gaussian.
- *A one-hidden-layer network with infinite width and random weights behaves like a Gaussian process, because the output is a sum of many independent terms.
- Networks cannot be trained.
- Wide networks are always worse.
>> The central limit theorem applied to the sum over hidden units makes the output Gaussian in the limit.

@@ regression-to-mean
say: When a result is unusually extreme, the next one tends to be closer to average, because extreme results are partly luck, and luck does not repeat.
mixup: Regression to the mean is not a force that pulls things back, and it is not a sign that something changed. It is a statistical effect of selecting the extremes of a noisy measurement. It fools people into crediting a treatment or blaming a cause for what was bound to happen anyway.
real: In 1886 Francis Galton studied the heights of parents and their adult children. Very tall parents tended to have children who were taller than average but not as tall as themselves, and very short parents had children who were shorter than average but not as short. He found that children's deviation from average height was roughly two thirds of their parents'. He called it "regression towards mediocrity", which is the origin of the word regression in statistics.

## 1
A student scores 95 on a maths test, far above the class average. Next week, with the same effort, she scores 86. Did she get lazy? Probably not. Part of that 95 was skill, and part was luck: the right questions came up, she felt sharp, a few guesses went her way. Skill stays. Luck does not repeat.

So the next result will probably drift back towards the average. Not because skill dropped, but because the luck part was unusually good the first time and will probably be ordinary the second.

The same works in reverse. A student who scored unusually low is likely to do somewhat better next time, with no help at all.

This is **regression to the mean**. The more luck is involved in a result, the stronger the effect. It fools people all the time. A coach shouts at a team after a terrible game, the next game is better, and the shouting gets the credit.

?? A student has a brilliant result on one test. Without any change, what is the most likely result on the next test?
- Even higher.
- *Somewhat lower, closer to the average.
- Exactly the same.
- Zero.
>> Part of an extreme result is luck, which will probably not repeat.

## 2
Suppose each measurement is **true skill plus luck**: $\text{score} = \text{skill} + \text{noise}$. If you pick the people with the highest scores, you pick those with high skill *and* high luck. On a retest, the skill is still there but the luck is fresh, so the retest average is lower. How much lower depends on how reliable the test is:

$$\mathbb{E}[\text{retest} - \mu] = r \times (\text{first score} - \mu),$$

where $r$ is the correlation between the two measurements ([[correlation]]) and $\mu$ is the average. If $r = 1$ (no luck), there is no regression. If $r = 0$ (pure luck), the best expectation for the retest is just the average.

**Where you meet it.**

- **Sport and medicine**: an athlete on the cover of a magazine has a worse next season; a patient who sees a doctor when symptoms are at their worst improves, whatever the treatment.
- **Business and policy**: a school or branch that was worst last year improves without any intervention.
- **AI**: the model at the top of a leaderboard, or the setting that won a hyperparameter search, tends to look a bit worse on fresh data ([[benchmarks]], [[hyperparameters]]).

**What it is not.** It is not a pull towards the mean over time in a single process, and not the gambler's fallacy (which concerns independent events). It happens whenever we *select* extremes from noisy data.

**How to think about it.** Any extreme result is a mixture of signal and noise, and selection picks the lucky ones. The way to avoid being fooled is to compare against a control group, or to retest ([[ab-test]]). It leads to [[selection-bias]] in general, and to why honest AI evaluation needs a fresh test set ([[test-set]]).

?? A company gives extra training to its 10 worst-performing branches, and next quarter they do better on average. What should it be wary of?
- Nothing: the training worked.
- *Regression to the mean: unusually bad results tend to improve anyway, so a comparison group is needed.
- The branches have forgotten the training.
- The best branches must have got worse.
>> Selecting the worst performers picks out partly unlucky results, which would rise on average with no help.

## 3
**A model-and-luck example.** Each model has true skill and takes a test with random noise:

- skill varies across models with variance 1,
- noise (luck) has variance 1,
- so a test score has variance 2, and the correlation between two tests of the same model is $1/(1+1) = 0.5$.

A model scores 3 points above the average. How much of that is skill? The expected skill given the score is

$$\mathbb{E}[\text{skill} \mid \text{score}] = \frac{\text{var(skill)}}{\text{var(skill)} + \text{var(noise)}} \times 3 = 0.5 \times 3 = 1.5.$$

On a retest, expect about $+1.5$: half of the lead disappears. A model that was top out of 1,000 by a big margin would typically fall back by about half of its lead.

**Galton's heights.** Let adult height have standard deviation 7 cm. If a parent is 14 cm above average (2 standard deviations), and the ratio is about $2/3$ as Galton found, the child is expected to be $2/3 \times 14 \approx 9$ cm above average, 1.3 standard deviations.

**Standardised version.** If the correlation between two tests is 0.6 and a student was 2 standard deviations above average on test 1, expect $0.6 \times 2 = 1.2$ standard deviations above average on test 2.

?? Two tests have a correlation of 0.6. A student scores 2 standard deviations above average on the first. What do you expect on the second?
- 2 standard deviations above average.
- *1.2 standard deviations above average.
- Exactly average.
- 0.6 standard deviations above average.
>> The expected retest deviation is the correlation times the first deviation: 0.6 × 2 = 1.2.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)
n = 100_000
skill = rng.normal(0, 1, n)
test1 = skill + rng.normal(0, 1, n)
test2 = skill + rng.normal(0, 1, n)
top = test1 > np.quantile(test1, 0.99)                # the top 1% on test 1
print(test1[top].mean(), test2[top].mean())           # test 2 is about half of test 1
```

Selecting the top 1% on test 1 gives a mean of about 3.8 on test 1 but only about 1.9 on test 2, close to half.

**Spotting it in practice.**

- **Plot** retest against first test. A line with slope below 1 through the middle of the cloud means regression is present.
- **Compare the selected group with a similar unselected group** measured the same way. Only a difference between them is evidence of a real effect.
- **Use a different sample for selection and for measurement.** If you choose the best prompt on one set of examples, evaluate it on another ([[test-set]], [[validation-set]]).

**Shrinkage is the cure.** Instead of trusting each raw score, pull it towards the overall average by an amount that reflects how noisy it is. This is the idea behind ridge regression ([[regularisation]]), empirical Bayes, and the "James-Stein" estimator, and it is automatically what a Bayesian does with a prior ([[bayes]]). A rating for an item with 3 reviews should be pulled firmly towards the overall average; one with 3,000 reviews barely at all.

**In machine learning.**

- A model chosen as best out of many candidates has an optimistic score ("winner's curse").
- Early-stopping and hyperparameter search both select on noise ([[hyperparameters]]).
- Reported gains from tweaks on one benchmark often shrink on a new test set ([[cross-validation]]).

?? How does shrinkage treat an item rated by only 3 people compared with one rated by 3,000?
- Both are treated identically.
- *The 3-rating item is pulled more strongly towards the overall average, since its raw score is much noisier.
- The 3,000-rating item is pulled more.
- Neither is adjusted.
>> The less reliable the raw score, the more it should be shrunk towards the average.

## 5
**Shrinkage in statistics.** Efron and Morris (1975, 1977) showed with baseball batting averages after the first 45 times at bat in the 1970 season that shrinking each player's average towards the overall average predicted the rest of the season better than the raw averages did, for the group as a whole. It is a famous demonstration of Stein's finding that, for three or more quantities estimated at once, raw estimates can be beaten by shrunk ones.

**The cost of repeated testing on one set.** Dwork and colleagues (2015) showed how reusing a test set many times lets the analyst overfit to it, and proposed methods that add noise to protect a holdout. Roelofs and colleagues (2019) examined over a hundred Kaggle competitions and found less of this adaptive overfitting than feared. Recht and colleagues (2019) built new test sets for CIFAR-10 and ImageNet and found that models' accuracy dropped markedly, by about 11 to 14 points on ImageNet, though the *ranking* of models mostly held up, which they took as a sign that the drop came from small differences in the data, not simple overfitting to the old test set.

**Language-model benchmarks.** Zhang and colleagues (2024) wrote a fresh set of grade-school maths problems like those in a popular benchmark and found that some model families scored noticeably worse on it, pointing to some memorisation or overfitting to the old set ([[contamination]]).

**Open questions.** How to separate genuine progress from selection effects when thousands of models, prompts and settings are tried; how to build benchmarks that stay fresh; and how to turn shrinkage ideas into routine practice for leaderboards ([[arena]], [[multiple-testing]]).

?? What did Recht and colleagues (2019) find when they built new test sets for CIFAR-10 and ImageNet?
- Accuracy rose on the new sets.
- *Accuracy dropped substantially, though the ranking of models mostly stayed the same.
- Models could not be tested at all.
- The two sets gave identical numbers.
>> New test data from a similar source gave lower scores, showing the original numbers were optimistic.

@@ multiple-testing
say: Run enough tests and some will look significant by chance alone, so you must account for how many you ran.
mixup: A p-value of 0.05 means a 5% false-alarm rate for one test, not for a whole study of many tests. Ask "how many things did I try?" before you believe the one that worked.
real: In 2009 neuroscientists Craig Bennett and colleagues put a dead Atlantic salmon in a brain scanner, showed it photographs of people in social situations, and asked it, tongue in cheek, to judge their emotions. With the usual uncorrected analysis, the scanner showed "brain activity" in the dead fish's head. The study, which won an Ig Nobel Prize in 2012, was a warning that testing tens of thousands of small regions of the brain will turn up false positives unless you correct for the number of tests.

## 1
Suppose a fair coin lands heads, and a friend says, "Amazing, I bet you can't do that ten times in a row!" The chance of ten heads in a row is about one in a thousand. If you tried once and got it, you would be astonished.

But now imagine a thousand people each flipping ten coins. You would *expect* about one of them to get ten heads in a row, just by luck. If you only heard about that one person, you would think they were special.

That is the trap. A one-in-twenty fluke is rare for one try. But try twenty different things, and you should expect a fluke to turn up somewhere. If you hear only about the lucky one, it looks like discovery.

So when a study, a startup or an AI team tests many things and reports the winners, ask: how many did you try? **Multiple testing** is the problem, and the correction is to raise the bar to match the number of tries.

?? A thousand people each flip a fair coin ten times. About how many will get ten heads in a row by luck alone?
- None.
- *About one.
- About a hundred.
- All of them.
>> Ten heads has a chance of about 1 in 1,024, so out of 1,000 people you expect about one.

## 2
A significance test with threshold $\alpha = 0.05$ lets a true "no effect" slip through as a false alarm 5% of the time ([[hypothesis-tests]]). With $m$ independent tests all of which have no real effect, the chance of at least one false alarm is

$$1 - (1 - \alpha)^m.$$

For $m = 20$ this is $1 - 0.95^{20} \approx 0.64$. For $m = 100$ it is about 0.99.

**Two kinds of control.**

- **Family-wise error rate (FWER)**: the chance of *any* false alarm. The **Bonferroni** correction tests each hypothesis at $\alpha/m$. Simple and strict.
- **False discovery rate (FDR)**: the expected *share* of your discoveries that are false. The **Benjamini-Hochberg** procedure controls it, and is more powerful when you test many things and expect some real effects.

**Where you meet it.** Genetics (testing 20,000 genes), brain imaging, A/B tests with many metrics or segments, and AI work: comparing many models, prompts, settings or benchmarks, then reporting the best.

**Hidden forms of multiple testing.** Trying several ways to analyse the data ("the garden of forking paths"), looking at many subgroups, stopping when the result looks good, and choosing the best of many runs all inflate false positives, even if each step feels reasonable.

**What it is not.** It is not an argument against testing many things. It says that your conclusions must account for how many you tested, including those you tried and dropped.

**How to think about it.** One test controls a 5% risk; a hundred tests quietly multiply it. Link [[hypothesis-tests]] (the single test) to [[ab-test]] (where many metrics are checked) and to [[benchmarks]] (where many models compete).

?? Twenty independent tests are run, each at the 5% level, and none of the effects is real. About how likely is it that at least one comes out significant?
- 5%
- 20%
- *About 64%
- 100%
>> The chance of no false alarm in 20 tests is 0.95 to the power 20, about 0.36, so at least one is about 0.64.

## 3
**By hand.** At $\alpha = 0.05$:

| Number of tests | Chance of at least one false alarm |
|---|---|
| 1 | 5.0% |
| 5 | 22.6% |
| 20 | 64.2% |
| 100 | 99.4% |

**Bonferroni.** With 5 tests, test each at $0.05/5 = 0.01$.

**Benjamini-Hochberg.** Sort the p-values from smallest to largest. Compare the $i$-th smallest to $(i/m)\,q$ and find the largest $i$ that passes. Take $m = 5$, $q = 0.05$ and p-values:

| Rank $i$ | p-value | Threshold $(i/5) \times 0.05$ | Passes? |
|---|---|---|---|
| 1 | 0.001 | 0.010 | yes |
| 2 | 0.011 | 0.020 | yes |
| 3 | 0.012 | 0.030 | yes |
| 4 | 0.013 | 0.040 | yes |
| 5 | 0.400 | 0.050 | no |

The largest passing rank is 4, so BH calls the first four significant. Bonferroni, with its threshold of 0.01, calls only the first. BH accepts that around 5% of the discoveries may be false, in exchange for finding more.

**Expected false alarms.** Test 1,000 hypotheses, of which 100 are real effects, with 80% power and $\alpha = 0.05$. You find about 80 real effects and, among the 900 nulls, about 45 false alarms. So 45 of your 125 findings, 36%, are false. When real effects are rare, a large share of the "winners" can be noise.

?? With 5 tests, how does the Bonferroni correction set the threshold for each test at an overall 0.05?
- 0.05 for each.
- *0.01 for each.
- 0.25 for each.
- 0.5 for each.
>> It divides 0.05 by the number of tests: 0.05 / 5 = 0.01.

## 4
```python
from statsmodels.stats.multitest import multipletests
pvals = [0.001, 0.011, 0.012, 0.013, 0.40]
print(multipletests(pvals, alpha=0.05, method="bonferroni")[0])  # [ True False False False False]
print(multipletests(pvals, alpha=0.05, method="fdr_bh")[0])       # [ True  True  True  True False]
```

**Choosing a correction.**

| Situation | Method |
|---|---|
| A few confirmatory tests; a false alarm is costly | Bonferroni or Holm |
| Many exploratory tests; findings will be followed up | Benjamini-Hochberg |
| Tests are strongly dependent | Benjamini-Yekutieli, or permutation methods ([[permutation-test]]) |
| Comparing many models on the same data | Pre-register one main comparison; report the rest as exploratory |

Holm's procedure is never worse than Bonferroni and as simple.

**Practical habits for AI work.**

- **Count your tries**: log every prompt, setting and model you compared; the number belongs in the report ([[experiment-tracking]]).
- **Hold out a final test set** used once, after all choices are made ([[test-set]]).
- **Prefer one pre-chosen primary metric** to a dashboard of twenty.
- **Beware subgroups**: slice data by enough categories and some slice will show a "significant" gap in fairness metrics ([[fairness]]).
- **Treat the winner with suspicion**: expect its advantage to shrink on fresh data ([[regression-to-mean]]).
- **Search over hyperparameters is multiple testing**, so the best validation score is optimistic ([[hyperparameters]], [[grid-search]]).

**Failure modes.** Correcting only the tests you report; using Bonferroni with thousands of tests, so nothing can ever be found; and ignoring dependence between tests.

?? Why is reporting only the best of twenty tried prompts as "better than the baseline" misleading?
- Prompts cannot be compared.
- *Among twenty tries, one will look good by chance, so its advantage is likely to shrink on fresh data.
- Baselines are always best.
- Twenty is too few to run.
>> Picking the winner from many candidates builds in optimism, since selection favours luck.

## 5
**Controlling discoveries.** Benjamini and Hochberg (1995) introduced false discovery rate control, which reshaped genetics and imaging by allowing thousands of simultaneous tests without losing all power. Storey (2002) extended it with q-values. Wang and Ramdas (2022) showed how to control the false discovery rate using e-values, which stay valid under flexible stopping and dependence ([[hypothesis-tests]]).

**The garden of forking paths.** Simmons, Nelson and Simonsohn (2011) showed that ordinary flexibility in analysis, such as choosing when to stop collecting data, which variables to include, which measures to report and which conditions to keep, can push the false-positive rate for a true null above 60%. Gelman and Loken (2013) pointed out that the problem arises even when no one deliberately hunts, since the analysis choices depend on the data that the researcher sees.

**AI evaluation.** Leaderboards invite millions of comparisons, and prompts and settings are tuned on the very benchmarks used to report results ([[benchmarks]], [[contamination]]). Dwork and colleagues (2015) described how reuse of a holdout set leaks information about it ([[regression-to-mean]]). Teams testing thousands of prompt and model variants need routine corrections or fresh data ([[evals]], [[prompt-optimisation]]).

**Open questions.** Practical, valid methods for sequences of adaptive experiments run by automated agents; how to treat researcher degrees of freedom in model development; and how to report the "number of tries" honestly in a field where compute makes trying more things cheap.

?? What did Simmons, Nelson and Simonsohn (2011) demonstrate?
- Flexible analysis choices never matter.
- *Ordinary flexibility in how data is analysed can push false-positive rates far above 5%.
- That p-values are always zero.
- That all studies replicate.
>> Choices such as when to stop collecting data and which measures to report add up to many hidden tests.

@@ determinant
say: The determinant tells you how much a matrix stretches or squashes space, and rank counts how many independent directions survive; a determinant of zero means something has been flattened for good.
mixup: A zero determinant does not mean the matrix is "empty" or all zeros. It means the matrix squashes space into fewer dimensions, so it cannot be undone. Rank and determinant are related but not the same: rank counts surviving directions, while the determinant measures the size change and only exists for square matrices.
real: Determinants were found twice, independently, long before matrices had a name. The Japanese mathematician Seki Takakazu described them in 1683 while solving sets of linear equations, and Leibniz wrote about the same idea in a letter in 1693. Today the same quantity sits inside normalising-flow image models, where it keeps the probabilities exact as noise is bent into pictures.

## 1
Picture a square sheet of rubber on a table, exactly one centimetre on each side. Now stretch it: pull it twice as long in one direction and three times as long in the other. The sheet now covers six square centimetres. The stretch has a single number attached to it: **6**.

Now imagine a different push that tips the sheet on its edge and squashes it into a thin line. The area is now zero. Nothing you do afterwards can bring the flat sheet back, because many different points have been crushed onto the same spot.

A matrix is a machine that moves every point of space in one go. The number that says "by how much did this machine change areas (or volumes)?" is its **determinant**. The number that says "how many directions did it keep alive?" is its **rank**. The flattened sheet has lost a direction, so its determinant is zero and its rank has dropped.

?? A matrix turns a one-centimetre square into a thin line. What is its determinant?
- 1
- The length of the line
- *0
- It cannot be said
>> The line has no area, so the area scaling factor is zero, and a zero determinant means a direction has been squashed away.

## 2
The **determinant** of a square [[matrix]] is the factor by which it scales areas (in 2D), volumes (in 3D) or their higher-dimensional cousins. A determinant of 3 means every region ends up three times as big. A negative determinant means the space has been flipped, like a mirror image, as well as scaled. A determinant of 0 means space has been flattened into fewer dimensions.

The **rank** is the number of independent directions in the output. A 3x3 matrix that squashes all of space onto a flat plane has rank 2. Rank is also the number of rows that cannot be built by combining the other rows. It is the idea of a basis from [[vector-spaces]] applied to what the matrix produces.

**Why it matters.** A matrix can be undone only if its determinant is not zero, which is the whole story behind the [[inverse]] and solving equations. Rank tells you how much real information a table of numbers holds. A million-by-million table of rank 5 is really five directions in disguise.

**What it is not.** The determinant is not the size of the entries, and it is not defined for tall or wide matrices. Rank works for any shape.

**How to think about it.** Carry one picture: a matrix is a machine that reshapes space. The determinant is its zoom factor, the rank is the dimension of what comes out, and "determinant zero" is the same fact as "rank dropped". The ideas that use it, [[eigen|eigenvectors]] (directions the machine only stretches) and [[change-of-variables]] (how probabilities rescale when space is bent), both lean on the zoom factor. In AI, low rank is the reason cheap fine-tuning works ([[low-rank]], [[lora]]): many weight changes only need a few directions.

?? What does a negative determinant tell you?
- The matrix has no inverse.
- The matrix has rank zero.
- *Space is scaled and also flipped, like a mirror image.
- The matrix has negative entries.
>> The size of the determinant is the zoom factor, and its sign records whether orientation was reversed.

## 3
**The 2x2 formula.** For a matrix with rows $(a, b)$ and $(c, d)$:

$$\det = ad - bc$$

Take the matrix with rows $(3, 1)$ and $(2, 4)$. Its determinant is $3 \times 4 - 1 \times 2 = 10$. It sends the unit square to a slanted parallelogram of area 10.

Now take rows $(1, 2)$ and $(2, 4)$. The determinant is $1 \times 4 - 2 \times 2 = 0$. The second row is just twice the first, so every point lands on one line. Rank is 1.

**Facts you can check by hand.**

| Matrix | Rows | Determinant | Meaning |
|---|---|---|---|
| Stretch | $(2,0)$, $(0,3)$ | 6 | areas times 6 |
| Shear | $(1,1)$, $(0,1)$ | 1 | slanted but same area |
| Reflection | $(1,0)$, $(0,-1)$ | -1 | flipped, same area |
| Squash | $(1,2)$, $(2,4)$ | 0 | flattened to a line |

For a triangular matrix (zeros below the diagonal), the determinant is the product of the diagonal. Also, $\det(AB) = \det(A)\det(B)$: do two machines in a row and the zoom factors multiply.

**Finding rank.** Take the 3x3 matrix with rows $(1,2,3)$, $(2,4,6)$, $(1,0,1)$. Row 2 is twice row 1, so it adds nothing. Rows 1 and 3 point in different directions, so rank is 2, and the determinant is 0.

?? Matrix rows are $(1,2,3)$, $(2,4,6)$ and $(1,0,1)$. What is its rank?
- 3
- 1
- *2
- 0
>> The second row is twice the first, leaving only two independent rows.

## 4
```python
import numpy as np
A = np.array([(3., 1.), (2., 4.)])
print(np.linalg.det(A))                    # 10.0
sign, logdet = np.linalg.slogdet(A)        # safer for big matrices
print(np.linalg.matrix_rank(np.ones((5, 5))))   # 1
s = np.linalg.svd(A, compute_uv=False)     # rank = number of non-tiny singular values
print(s.prod())                            # equals |det A|
```

**In practice.**

- **Cost.** Computing a determinant by the textbook expansion is hopeless for big matrices. Libraries use an LU decomposition, costing about $n^3$ operations ([[big-o]]).
- **Use logs.** The determinant of a large matrix overflows or underflows quickly in floating point ([[floating-point]]). Work with $\log|\det|$ (`slogdet`) instead.
- **Rank is fuzzy.** With rounding error, a "zero" singular value comes out as $10^{-16}$, not exactly 0. `matrix_rank` counts values above a tolerance. The [[svd]] is the reliable way to read rank, and the singular values multiply to the absolute determinant.
- **Gaussians.** The density of a multivariate normal needs $\log\det\Sigma$. Practitioners get it cheaply from a Cholesky factor $L$: $\log\det\Sigma = 2\sum_i \log L_{ii}$.
- **Flows.** A normalising flow ([[flows]]) must have a cheap determinant for its [[jacobian]]. Designers use layers whose Jacobian is triangular, so the determinant is a sum of logs of the diagonal, costing $n$ rather than $n^3$.

**Debugging.** A "singular matrix" error means exactly dependent columns, such as two features that are copies of each other, or a one-hot encoding that keeps every category. Check the rank and the smallest singular value, and drop or combine the offending columns.

?? Why do libraries return the log of the determinant for large matrices?
- Logs are easier to print.
- The determinant is always negative.
- *The determinant itself can overflow or underflow in floating point, while its log stays in range.
- Logs make the matrix smaller.
>> A product of many numbers shrinks or explodes quickly, whereas the sum of their logs stays manageable.

## 5
**Why flows care.** The change-of-variables rule says a transformation $f$ rescales probability density by $|\det J_f|$, so training a flow by exact likelihood needs that determinant ([[change-of-variables]]). Dinh, Krueger and Bengio (2014) introduced NICE, whose coupling layers have a triangular Jacobian with determinant exactly 1, and Dinh, Sohl-Dickstein and Bengio (2016) extended this to RealNVP with cheap scaling. Kingma and Dhariwal's Glow (2018) added invertible 1x1 convolutions, parametrised so that their determinants are cheap. Chen and colleagues (2018) and Grathwohl and colleagues (2018, FFJORD) went further for continuous-time flows: the log-determinant becomes a trace, which can be estimated with random vectors instead of computed exactly.

**Rank as a model property.** Hu and colleagues (2021) built LoRA on the bet that the weight change needed for a new task has low rank. Aghajanyan, Zettlemoyer and Gupta (2020) showed that language models can be fine-tuned to good accuracy in a surprisingly small random subspace, which is a related finding about how few directions matter. Roy and Vetterli (2007) proposed an "effective rank", a smooth version of rank based on the spread of singular values, which researchers now use to ask how many directions a layer's weights or activations really use.

**Not yet understood.** Why trained networks end up with low effective rank, whether low rank helps or hurts generalisation, and how to estimate log-determinants of enormous matrices (for uncertainty methods that need curvature) without losing accuracy.

?? What did Hu and colleagues (2021) bet on when they built LoRA?
- That weights should be set to zero.
- *That the change in weights needed for a new task has low rank.
- That determinants are always positive.
- That fine-tuning needs no data.
>> If the update needs only a few directions, two thin matrices can store it far more cheaply than a full one.

@@ orthogonality
say: Directions at right angles share nothing, so bases built from them let you measure each direction independently with a simple dot product.
mixup: Orthogonal does not mean "opposite" or "unrelated in every way". It means exactly zero overlap in direction: a zero dot product. Opposite vectors have a strong overlap, with a negative sign. And in very high dimensions, random vectors are almost orthogonal for free.
real: Orthogonality is why your Wi-Fi works in a crowded room. Wi-Fi and 4G and 5G mobile networks use OFDM (orthogonal frequency-division multiplexing): data is spread over many close-packed sub-channels whose waves are exactly orthogonal over one symbol period, so a receiver can separate them even though they overlap in frequency. The same dot-product test that separates those channels separates features in an embedding.

## 1
Stand in a field and give two people directions. One walks due north, the other due east. However far the northbound walker goes, she never moves east at all. The two walks do not interfere. A GPS can report each one separately, "so far north, so far east", and nothing gets mixed up.

Now imagine a second pair: one person walks north, the other north-east. The north-east walker is also moving partly north, so the two walks overlap. If you try to say "how far north did we get?", the answer is tangled up with both.

**Orthogonal** is the word for the first pair: directions at right angles, with no overlap at all. Whenever you can describe something using orthogonal directions, each piece can be measured on its own. That is why maps use north and east, why screens use red, green and blue, and why people building AI systems want the features inside a model to be as independent as they can.

?? Why is it easier to describe a position using "north and east" than "north and north-east"?
- North is a better direction.
- North and east are shorter.
- *North and east are at right angles, so each can be measured without disturbing the other.
- North-east is not a real direction.
>> Orthogonal directions do not overlap, so each coordinate is independent.

## 2
Two [[vector|vectors]] are **orthogonal** when their dot product is zero. The dot product measures how much two vectors point the same way ([[norms]], [[similarity]]); zero means none of it. In 2D and 3D that is a right angle. In 1,000 dimensions you cannot picture it, but the test is the same.

A set of vectors that are all orthogonal to each other, and each of length 1, is an **orthonormal basis**. Its great gift is that coordinates are trivial. To find how much of a vector $x$ points along basis direction $u$, just compute $x \cdot u$. No equations to solve.

**What it is not.** Orthogonal is not "opposite": opposite vectors have a dot product of $-1$ (for unit length), the strongest possible link. It is also not "independent" in the statistics sense, though the two ideas are cousins ([[independence]], [[correlation]]).

**Where you meet it.** Orthogonal matrices keep lengths and angles. Orthogonal sub-channels carry data in Wi-Fi. Principal components in [[pca]] are orthogonal. The [[projection]] of a vector onto a direction is built from the dot product.

**How to think about it.** Orthogonality means "no interference". In a model, an embedding is a vector, and a feature such as "is a verb" or "is French" can be a direction in that space. If two features sit on orthogonal directions, turning one up does not change a reading of the other. This is the dream. The twist, covered at depth 5, is that models appear to store more features than they have orthogonal directions, packing them at slightly imperfect angles and tolerating a little interference.

?? Two unit vectors have a dot product of -1. Are they orthogonal?
- Yes, because they are perfectly related.
- Yes, because the number is negative.
- *No. They point in exactly opposite directions; orthogonal needs a dot product of 0.
- Only in three dimensions.
>> A dot product of 0 means no overlap; -1 means the maximum overlap, reversed.

## 3
**Test by hand.** The vectors $u = (1, 1)$ and $v = (1, -1)$ have dot product $1 \times 1 + 1 \times (-1) = 0$. They are orthogonal.

**Why coordinates become easy.** Write $x = (3, 1)$ as a mix of $u$ and $v$. Because they are orthogonal, the amount of each is

$$\frac{x \cdot u}{u \cdot u} = \frac{3 + 1}{2} = 2, \qquad \frac{x \cdot v}{v \cdot v} = \frac{3 - 1}{2} = 1.$$

Check: $2u + 1v = (2, 2) + (1, -1) = (3, 1)$. No equations were solved. With a non-orthogonal basis, each coefficient would depend on all the others.

**Making vectors orthogonal (Gram-Schmidt).** Take $a = (3, 0)$ and $b = (1, 2)$. Remove from $b$ the part that points along $a$:

$$b' = b - \frac{b \cdot a}{a \cdot a}\, a = (1, 2) - \frac{3}{9}(3, 0) = (1, 2) - (1, 0) = (0, 2).$$

Now $a \cdot b' = 0$. You have turned a slanted pair into a right-angled one.

**Almost orthogonal for free.** Two random directions in $d$ dimensions typically have cosine similarity about $1/\sqrt{d}$. In 1,000 dimensions, that is about 0.03. So high-dimensional space has room for a huge number of directions that are nearly orthogonal ([[curse-dim]]).

?? Using the vectors u = (1, 1) and v = (1, -1), what is the coefficient on v when writing x = (5, 1)?
- 3
- *2
- 4
- 1
>> (x · v) / (v · v) = (5 - 1) / 2 = 2, and the coefficient on u is (5 + 1) / 2 = 3, giving 3u + 2v = (5, 1).

## 4
```python
import numpy as np
A = np.random.randn(5, 3)
Q, R = np.linalg.qr(A)                 # columns of Q are orthonormal
print(np.allclose(Q.T @ Q, np.eye(3))) # True: Q^T Q = I

x = np.random.randn(5)
coords = Q.T @ x                       # coordinates: just dot products
proj = Q @ coords                      # projection of x onto the span of Q
```

**Why engineers like orthogonal matrices.**

- **Perfect conditioning.** An orthogonal matrix has condition number 1: it never amplifies rounding errors ([[floating-point]]).
- **Cheap inverse.** The inverse of $Q$ is $Q^\top$, no solving needed ([[inverse]]).
- **Stable depth.** Multiplying a vector by many orthogonal matrices keeps its length, so signals do not explode or vanish through a deep network ([[vanishing]]). That is the motive for orthogonal weight [[initialisation]], available as `torch.nn.init.orthogonal_`.

**Tools and numbers.** Householder reflections or Gram-Schmidt compute QR in $O(nd^2)$ ([[big-o]]). Classical Gram-Schmidt loses orthogonality with rounding errors, so libraries use Householder or the "modified" variant.

**Checking features.** To test whether a model keeps two concepts separate, compute the cosine between their directions (found, for instance, by [[probing]]). Near 0 means little interference; large values mean the readings are entangled.

**Common failure.** Forgetting to normalise. Orthogonal does not mean unit length. If you drop the division by $u \cdot u$ in the coordinate formula, you get answers scaled by the vector's length.

?? Why is orthogonal weight initialisation used in deep networks?
- It makes every weight equal to zero.
- *Multiplying by orthogonal matrices keeps vector lengths unchanged, so signals neither explode nor shrink with depth.
- It makes the network smaller.
- It removes the need for training.
>> Orthogonal matrices preserve length, which keeps the signal stable through many layers.

## 5
**Orthogonality in training.** Saxe, McClelland and Ganguli (2013) analysed deep linear networks exactly and showed that orthogonal initial weights let learning proceed at a depth-independent speed, which helped popularise orthogonal initialisation. Recent optimisers such as Muon (Keller Jordan and collaborators, 2024) go further and push each weight update towards an orthogonal matrix before applying it.

**More features than dimensions.** High-dimensional geometry allows many more vectors than dimensions to be placed almost at right angles to each other; the Johnson-Lindenstrauss lemma (1984) is a famous relative of this fact. Elhage and colleagues (2022) built toy models showing that networks use this: when features are sparse, a layer stores more features than it has neurons, as slightly overlapping directions, a state they called superposition. It makes single neurons hard to interpret because each carries several features at once ([[interpretability]]). Sparse autoencoders, applied to language models by Cunningham and colleagues (2023) and Bricken and colleagues (2023), try to recover the individual directions as a larger, mostly orthogonal dictionary ([[sparse-autoencoders]]).

**What we do not know.** How many features a real model stores, how much interference it tolerates in practice, whether the "linear direction" picture is the whole truth, and whether a better training method could give models cleaner, more orthogonal features without losing accuracy.

?? What is "superposition" in the work of Elhage and colleagues (2022)?
- Two models running at the same time.
- *A layer storing more features than it has dimensions, as overlapping, nearly orthogonal directions.
- Adding noise to the data.
- Turning every weight into a complex number.
>> Because features are sparse, the network can pack many into few dimensions, accepting a little interference.

@@ low-rank
say: A big matrix often hides a small amount of real information, so you can replace it by the product of two thin matrices that keep most of what matters.
mixup: Low-rank approximation is not just deleting small numbers from the matrix. It keeps the strongest directions of the whole matrix and drops the weak ones, which can leave every entry changed a little. It is also lossy: the dropped directions are gone.
real: In October 2006 Netflix offered a $1 million prize to anyone who could improve its movie-rating predictions by 10%. The grand prize was awarded in September 2009 to the team BellKor's Pragmatic Chaos. Matrix factorisation, which explains a huge table of user-by-film ratings with a few hidden "taste" directions, was one of the main ingredients, and Koren, Bell and Volinsky wrote it up in 2009.

## 1
Imagine a huge table showing how much each of a million people likes each of ten thousand films. That is ten billion numbers. But people are not ten billion independent mysteries. Most of the table can be explained by a few ideas: how much someone likes comedies, how much they like old films, how much they like action.

Suppose every person is described by a handful of "taste scores", and every film by a matching handful of "ingredient scores". To guess a person's rating, multiply their taste scores by the film's ingredient scores and add up. Now you only store a few numbers per person and per film, instead of the whole table.

That trick is **low-rank approximation**: replacing one giant table by two slim ones that, when multiplied together, rebuild the giant one almost exactly. The word "rank" counts how many hidden ingredients you allow.

?? Why can a table of ratings be stored with far fewer numbers than it has entries?
- Most entries are zero.
- *A few hidden factors, such as taste in genres, explain most of the pattern.
- Computers can compress anything perfectly.
- Ratings are random so they are small.
>> When a few factors drive the pattern, two thin tables of factors can rebuild the whole table closely.

## 2
A **low-rank approximation** replaces an $m \times n$ [[matrix]] $W$ by a product of two thinner matrices, $W \approx BA$, where $B$ is $m \times r$, $A$ is $r \times n$ and the **rank** $r$ is much smaller than $m$ and $n$ ([[determinant|rank]]).

The saving is large. The original has $mn$ numbers. The pair has $r(m + n)$. For a 4,096 by 4,096 matrix and $r = 8$, that is 16.8 million against 65,536.

**Which thin pair is best?** The [[svd]] gives the answer. It splits a matrix into directions ranked by strength (singular values). Keep the top $r$, drop the rest, and you have the best possible rank-$r$ approximation. That result is the Eckart-Young theorem.

**Where you meet it.**

- **Recommenders** ([[recommenders]]): users and items as short vectors of hidden factors.
- **Cheap fine-tuning** ([[lora]]): instead of updating a whole weight matrix, learn a low-rank change.
- **Compression**: shrink a layer by factorising it.
- **Attention caches**: some model designs store a compressed low-rank version of the keys and values to save memory ([[kv-cache]]).

**What it is not.** Low-rank is not sparse. A low-rank matrix can have no zeros at all; it is simple in its directions, not in its entries.

**How to think about it.** Ask "how many independent things are really going on here?" If the answer is small compared with the size of the table, a low-rank pair captures the pattern. It rests on the SVD, and it feeds [[lora]] and [[recommenders]]. Each time you meet a huge matrix in AI, it is worth asking whether its real information is thin.

?? A 1,000 by 1,000 matrix is approximated by two matrices of sizes 1,000 by 10 and 10 by 1,000. Roughly how many numbers are stored instead of one million?
- *20,000
- 10,000
- 100,000
- 2 million
>> Each thin matrix has 10,000 numbers, so the pair holds 20,000, about 2% of the original.

## 3
**A perfectly low-rank table.** Let user taste be $u = (1, 2, 3)$ and film ingredient be $v = (2, 1, 4)$. Their outer product, with entry (row $i$, column $j$) equal to $u_i v_j$, is

$$\begin{pmatrix} 2 & 1 & 4 \\ 4 & 2 & 8 \\ 6 & 3 & 12 \end{pmatrix}$$

Nine numbers, rebuilt from six. Every row is a multiple of the first, so rank is 1.

**An imperfect table.** Real tables are only approximately low-rank. The SVD sorts directions by strength. Suppose a matrix has singular values $10, 3, 1, 0.5$. The total "energy" is $10^2 + 3^2 + 1^2 + 0.5^2 = 110.25$.

Keep the top two directions (rank 2). The dropped values are 1 and 0.5, so the error size is $\sqrt{1^2 + 0.5^2} = \sqrt{1.25} \approx 1.12$, against a matrix size of $\sqrt{110.25} = 10.5$. That is about 10.6% error. Energy kept: $109 / 110.25 \approx 98.9\%$.

**Choosing $r$.** Plot the singular values. Where they fall off a cliff, stop. A common rule is to keep enough directions to hold 90% to 99% of the energy.

?? Singular values are 10, 3, 1 and 0.5. If you keep only the largest one (rank 1), what share of the energy is kept?
- 10%
- 50%
- *About 91%
- 99%
>> 10² / 110.25 = 100 / 110.25, about 0.907.

## 4
```python
import numpy as np
W = np.random.randn(512, 512)
U, s, Vt = np.linalg.svd(W, full_matrices=False)
r = 32
B = U[:, :r] * s[:r]          # 512 x r
A = Vt[:r, :]                 # r x 512
W_r = B @ A                   # best rank-r approximation (Eckart-Young)
err = np.linalg.norm(W - W_r) / np.linalg.norm(W)
```
A random matrix has no low-rank structure, so `err` stays large. Trained weight matrices and real data tables usually decay much faster, which is the point.

**Three ways to use it.**

| Use | What is low-rank | Trade-off |
|---|---|---|
| Compress a trained layer | The weights $W$ | Smaller and faster, some accuracy lost; often needs short retraining |
| Fine-tune cheaply ([[lora]]) | The change $\Delta W = BA$, with $W$ frozen | Tiny trainable parameter count; limited if the task needs a high-rank change |
| Collaborative filtering | The ratings table | Missing entries are filled in by the product |

**LoRA settings.** Typical ranks are 4 to 64, applied to attention projection matrices, with $B$ started at zero so training begins exactly at the base model. A larger rank means more capacity and more memory.

**Failure modes.** Choosing $r$ too small underfits. Factorising a matrix with many missing entries (ratings) needs methods such as alternating least squares or [[gradient-descent]] on the known entries only, with [[regularisation]] to avoid [[overfitting]]. Full SVD costs $O(mn\min(m,n))$, so for very large matrices people use randomised or iterative methods.

?? Why is B initialised to zero in a standard LoRA setup?
- To make the adapter bigger.
- *So the product BA is zero at the start and the model begins exactly as the base model.
- Because zero is the best weight.
- To stop gradients flowing.
>> The adapter then starts as "no change", and training moves it away only as needed.

## 5
**The mathematics.** Eckart and Young (1936) proved that truncating the SVD gives the closest possible rank-$r$ matrix, measured in the usual matrix sizes. Whole fields, from signal processing to recommender systems, grew from it.

**In language models.** Hu and colleagues (2021) proposed LoRA, freezing the pretrained weights and training only a low-rank update. Aghajanyan and colleagues (2020) had found earlier that fine-tuning can work in a surprisingly low-dimensional subspace. Zhao and colleagues (2024) proposed GaLore, which makes the *gradients* low-rank so full-weight training needs less optimiser memory. DeepSeek's V2 model (2024) used multi-head latent attention, which stores a compressed low-rank summary of keys and values to shrink the cache during generation. Biderman and colleagues (2024) compared LoRA with full fine-tuning on code and maths and found LoRA learned less but also forgot less of the original abilities.

**Open questions.** When is a task truly low-rank, and when does a low-rank limit hurt? Why do trained weights have fast-decaying singular values? Can low-rank structure be found during pretraining, not only after it, to make large models cheaper to build and serve?

?? What did Biderman and colleagues (2024) report when comparing LoRA with full fine-tuning?
- LoRA learned more and forgot more.
- *LoRA learned less new material but also forgot less of the original abilities.
- They behaved identically.
- LoRA could not be used for code.
>> The low-rank limit restrains how far the model moves, which costs some learning and protects some old skills.

@@ tensors
say: A tensor is a grid of numbers with any number of dimensions: a list is one-dimensional, a table is two, and a batch of colour images is four.
mixup: In AI, a tensor is just a multi-dimensional array with a shape and a number type. It is not the physicist's tensor with special rules for how it changes when you rotate your axes, though the two share a name and a family tree.
real: Google Brain released TensorFlow as open-source software in November 2015. It took its name from the idea of data, in the form of tensors, flowing through a graph of operations. Its successors PyTorch and JAX also store everything, from training images to the billions of weights in a language model, as tensors.

## 1
A single number is one dot. A list of numbers, like a row of houses in a street, is a line of dots. A table of numbers, like a spreadsheet, is a flat sheet of dots. Now stack many sheets and you have a block, like a deck of cards or a pile of spreadsheets. Stack many blocks on shelves and you have something you cannot easily draw, though you can still say exactly where each number lives: "shelf 3, sheet 2, row 7, column 5".

A **tensor** is the general name for all of these. The number of directions you need to point at one value is the tensor's number of dimensions. A photograph is a tensor with three: height, width and colour. A hundred photographs in a pile need a fourth: which photograph.

The reason AI uses tensors is practical. Computers are fast at doing the same thing to enormous regular blocks of numbers at once, and tensors are such blocks.

?? A single black-and-white photograph is a grid of brightness numbers. How many dimensions does that tensor have?
- 1
- *2
- 3
- 4
>> A grey image needs a row and a column to find each pixel, so two indices.

## 2
A **tensor** is an array of numbers with a **shape**, the size along each dimension, and a **data type** such as 32-bit or 16-bit floating point. It generalises the [[vector]] (one dimension) and the [[matrix]] (two) to any number.

| Name | Dimensions | Example | Shape |
|---|---|---|---|
| Scalar | 0 | one loss value | () |
| Vector | 1 | an embedding | (768) |
| Matrix | 2 | a weight table | (768, 3072) |
| 3D tensor | 3 | a batch of text | (8, 512, 768) |
| 4D tensor | 4 | a batch of colour images | (32, 3, 224, 224) |

**Reading a shape.** The text batch means 8 passages, each 512 [[tokens]] long, each token an [[embedding]] of 768 numbers.

**Why it matters.** Every framework stores data, weights, gradients and activations as tensors ([[frameworks]], [[images]]). Operations such as matrix multiplication work on whole tensors at once, which suits [[gpu|GPUs]] ([[parallelism]]). Most real-world bugs in deep learning code are shape mismatches.

**What it is not.** A tensor is not a table of mixed types like a spreadsheet with text and dates: all its entries share one number type. And it is not magical; the dimensions mean whatever you decide they mean.

**How to think about it.** Think of the shape as a sentence: "batch of 8, 512 positions, 768 features". Operations are things you do along one of those named directions: add up over positions, multiply along features, spread across the batch. If you can say what each dimension means, you can read almost any model code. [[arrays]] covers how you hold them in code, and [[autodiff]] works by tracking tensors through every step.

?? A tensor has shape (8, 512, 768) for a batch of text. What does the 512 stand for?
- The batch size.
- *The number of token positions in each passage.
- The size of the vocabulary.
- The number of layers.
>> By convention the middle axis is the sequence, and each of its positions holds a vector of 768 numbers.

## 3
**Counting and size.** A batch of 32 colour images, each 224 by 224 pixels with 3 colour channels, has shape (32, 3, 224, 224). The number of entries is

$$32 \times 3 \times 224 \times 224 = 4{,}816{,}896.$$

At 4 bytes per number (32-bit float) that is 19,267,584 bytes, about 19 MB. In 16-bit floats, half that. Memory is just the entry count times the bytes per number.

**Indexing.** The value at `x[5, 1, 100, 20]` is image number 5, green channel (index 1), row 100, column 20.

**Matrix multiplication with extra dimensions.** To apply a layer with weights of shape (768, 3072) to a batch of shape (8, 512, 768), the final dimension must match: 768 meets 768. The result has shape (8, 512, 3072). Each of the 8 times 512 token vectors is multiplied by the same matrix.

**Broadcasting.** Adding a bias of shape (3072) to a result of shape (8, 512, 3072) works because the smaller tensor is treated as if repeated along the missing axes. Shapes line up from the right: sizes must be equal or 1.

**Reshaping.** A tensor with 24 entries can be shaped (24), (4, 6), (2, 3, 4) or (2, 12): the same numbers, read differently.

?? You multiply a tensor of shape (8, 512, 768) by a weight matrix of shape (768, 3072). What is the result's shape?
- (768, 768)
- (8, 768, 3072)
- *(8, 512, 3072)
- It is an error.
>> The final axis is replaced: 768 numbers per token become 3,072 per token.

## 4
```python
import torch
x = torch.randn(8, 512, 768)             # batch, tokens, features
W = torch.randn(768, 3072)
y = x @ W                                # (8, 512, 3072)
y = y + torch.randn(3072)                # broadcasting the bias

# einsum names the axes: attention scores between all token pairs
q = torch.randn(8, 12, 512, 64)          # batch, heads, tokens, head size
k = torch.randn(8, 12, 512, 64)
scores = torch.einsum("bhid,bhjd->bhij", q, k)   # (8, 12, 512, 512)

print(x.shape, x.dtype, x.device, x.is_contiguous())
```

**Practical points.**

- **Views and copies.** `reshape`, `transpose` and slicing often return a *view* of the same memory. Changing one changes the other. `contiguous()` or `clone()` make real copies.
- **Layout matters for speed.** Images may be stored channels-first (NCHW) or channels-last (NHWC); GPUs and libraries prefer one or the other.
- **Dtype and device.** Mixing 16-bit and 32-bit tensors, or a tensor on the GPU with one on the CPU, raises errors or silently slows things down ([[mixed-precision]]).
- **Memory.** The attention scores above hold $8 \times 12 \times 512 \times 512 \approx 25$ million entries, and they grow with the square of the length ([[big-o]], [[activation-memory]]).

**Debugging shape errors.** Print `.shape` after every step. Name the axes in comments. Use `einsum` or the `einops` library so that the code states what each axis is. Test with tiny sizes (batch 2, length 3) where you can check by eye.

?? Why can changing a tensor after a transpose sometimes change the original tensor too?
- Tensors are always linked.
- The framework copies data every time.
- *Transpose often returns a view that shares the same memory instead of copying it.
- It is a bug in the library.
>> Views avoid copying by pointing at the same numbers, so edits are shared.

## 5
**Beyond plain arrays.** Rogozhnikov's einops (2022) made tensor reshaping readable by naming axes in patterns. Libraries such as jaxtyping let code declare shapes in type hints, so a wrong shape is caught early. PyTorch has experimented with named dimensions, and Sasha Rush's "Tensor Considered Harmful" essay (2019) argued for naming axes rather than counting them. Even so, most code still relies on convention.

**Hardware.** Since the Volta generation in 2017, NVIDIA GPUs include tensor cores that multiply small blocks of numbers in a single step, and Google's TPUs are built around a matrix unit ([[ai-chips]]). The shape of your tensors must fit these blocks to get full speed, which is why model sizes are often multiples of 64 or 128.

**Number formats.** Newer low-precision formats such as 8-bit floating point (Micikevicius and colleagues, 2022) and block-scaled formats trade accuracy for speed and memory ([[floating-point]]). Storing weights as grouped integers with shared scales ([[quantisation]]) is now standard for serving.

**Structured tensors.** Treating a huge weight tensor as a network of smaller tensors, called tensor networks, can compress it a great deal. Novikov and colleagues (2015) did this for fully connected layers ([[tensor-product]]).

**Open questions.** What layout and number format will best suit the next generation of chips, how to make shape errors impossible by design, and whether most weights of large models can be stored in much richer compressed tensor forms without a loss in quality.

?? Why are model dimensions often chosen as multiples of 64 or 128?
- It is a superstition.
- *They fit the block sizes that tensor cores and matrix units process most efficiently.
- Smaller numbers are not allowed.
- Frameworks reject other sizes.
>> Hardware multiplies fixed-size blocks, so sizes that fill whole blocks waste nothing.

@@ complex-numbers
say: A complex number is a pair of ordinary numbers that works like an arrow on a flat plane: multiplying two of them multiplies their lengths and adds their angles, which makes it the natural language of rotation and waves.
mixup: "Imaginary" does not mean unreal or useless. The number $i$ is just a rule: a quarter-turn on the plane, so that doing it twice gives a half-turn, which is multiplication by $-1$. Complex numbers are used every day in radio, audio and quantum physics, and inside the position code of many language models.
real: Complex numbers were forced on mathematicians by cubic equations. In 1545 Gerolamo Cardano published a formula for solving cubics that sometimes needed square roots of negative numbers on the way to an ordinary real answer. In 1572 Rafael Bombelli set out rules for calculating with such numbers and showed that they gave correct real solutions. Roughly 450 years later, rotary position embeddings in language models treat pairs of features as complex numbers and rotate them.

## 1
Take a clock hand pointing at 3. Turn it a quarter of the way round and it points at 12. Turn it another quarter, and it points at 9, the opposite side. Two quarter-turns made a half-turn.

Now think of a number line, and the number 1 on it. Turning by a half-turn takes 1 to $-1$. Multiplying by $-1$ does the same thing. So multiplying by $-1$ is a half-turn, and a quarter-turn is the thing which, done twice, gives $-1$. No number on the ordinary line does that. So we invent a new direction, up out of the line, and call the quarter-turn **$i$**.

That gives a flat plane instead of a line. Every point on it is a **complex number**: some of the ordinary direction (the "real" part) and some of the new direction (the "imaginary" part). It is an arrow with a length and an angle. Multiply two arrows and you get a clean rule: lengths multiply and angles add. That is why complex numbers describe anything that turns or waves.

?? What does multiplying by i do to an arrow on the plane?
- Doubles its length.
- Reverses it.
- *Turns it by a quarter-turn (90 degrees) without changing its length.
- Makes it disappear.
>> $i$ is the quarter-turn; doing it twice gives a half-turn, which is multiplication by $-1$.

## 2
A **complex number** is written $z = a + bi$, with $a$ and $b$ ordinary numbers and $i^2 = -1$. Draw it as the point $(a, b)$ on a plane, or as an arrow from the origin: a [[vector]] with two parts.

Two views of the same number:

- **Rectangular**: $a + bi$.
- **Polar**: a length $r = \sqrt{a^2 + b^2}$ (the modulus) and an angle $\theta$, written $z = r e^{i\theta}$.

The second form comes from Euler's formula, $e^{i\theta} = \cos\theta + i\sin\theta$, which ties complex numbers to exponentials ([[exp-log]]). It says that $e^{i\theta}$ is a point on the circle of length 1 at angle $\theta$. So multiplying by $e^{i\theta}$ rotates by $\theta$.

**Why it matters.** Rotation, waves, vibrations and quantum states all have a size and a phase (an angle), and a complex number stores both. The [[fourier|Fourier transform]] writes signals as spinning complex numbers; [[qubit|qubits]] have complex amplitudes; [[unitary]] matrices are the complex cousin of rotations.

**What it is not.** It is not two separate numbers glued on: multiplication mixes the two parts in a way that makes it behave like a single number. And it is not a different "kind" of number that needs mysticism; it is arithmetic on points of a plane.

**How to think about it.** A complex number is a rotation-and-scaling dial. To multiply, multiply the lengths and add the angles. Its link to AI runs through waves and rotations: Fourier-style methods use it to read patterns, and rotary position encoding uses it to mark where a token sits in a sentence ([[positions]]). It builds on [[vector]] arrows and on [[exp-log]]; and it feeds [[unitary]], [[fourier]], [[qubit]], [[bloch-sphere]] and [[interference]].

?? In polar form, what happens to the angles when you multiply two complex numbers?
- They multiply.
- They are subtracted.
- They stay the same.
- *They add.
>> Writing $z_1 = r_1e^{i\theta_1}$ and $z_2 = r_2e^{i\theta_2}$ gives $z_1 z_2 = r_1r_2e^{i(\theta_1+\theta_2)}$.

## 3
**Arithmetic by hand.** Add the parts separately: $(1 + 2i) + (3 - i) = 4 + i$. Multiply by expanding and using $i^2 = -1$:

$$(1 + 2i)(3 - i) = 3 - i + 6i - 2i^2 = 3 + 5i + 2 = 5 + 5i.$$

**Length and angle.** For $z = 3 + 4i$: length $\sqrt{9 + 16} = 5$, angle $\arctan(4/3) \approx 53.1^\circ$.

**Check the rule "lengths multiply, angles add".** Take $1 + i$: length $\sqrt{2}$, angle $45^\circ$. Square it:

$$(1 + i)^2 = 1 + 2i + i^2 = 2i.$$

The result $2i$ has length 2, which is $\sqrt{2} \times \sqrt{2}$, and angle $90^\circ$, which is $45^\circ + 45^\circ$. It works.

**The conjugate.** The conjugate of $a + bi$ is $a - bi$ (a mirror image). Multiplying a number by its conjugate gives its length squared: $(3 + 4i)(3 - 4i) = 9 + 16 = 25$. This is how you divide, and how quantum probabilities are found.

**Rotation by a fixed step.** Multiply by $e^{i\cdot 90^\circ} = i$ four times and you return to start, because $i^4 = 1$. Starting at 1: $1 \to i \to -1 \to -i \to 1$.

?? What is (2 + i)(2 - i)?
- 3
- *5
- 4 - i
- 3 + 4i
>> Multiplying by the conjugate gives the length squared: $4 + 1 = 5$.

## 4
```python
import cmath, numpy as np
z = 3 + 4j                          # Python writes i as j
print(abs(z), cmath.phase(z))       # 5.0  0.927 radians
print(z * (1 + 1j), z.conjugate())

def rope(x, pos, base=10000.0):
    """Rotary position embedding: x has shape (n, d) with d even."""
    n, d = x.shape
    freq = base ** (-np.arange(0, d, 2) / d)          # one speed per pair
    angle = pos[:, None] * freq[None, :]              # (n, d/2)
    z = x[:, 0::2] + 1j * x[:, 1::2]                  # pair up features
    z = z * np.exp(1j * angle)                        # rotate each pair
    out = np.empty_like(x)
    out[:, 0::2], out[:, 1::2] = z.real, z.imag
    return out
```
(Real implementations such as Llama's may pair features differently, but the idea is the same.)

**Why this works.** Rotate a query at position $m$ and a key at position $n$ with the code above. Their dot product then depends on $m - n$ only: the *relative* distance. Rotations add angles, so the absolute positions cancel ([[attention]], [[qkv]]).

**Practical points.**

- **Precision.** Phases computed with large positions lose accuracy in low-precision formats ([[floating-point]]), so rotations are often computed in 32-bit.
- **Frameworks.** PyTorch and JAX support complex tensors and gradients, but most neural network layers use real numbers, with complex numbers stored as pairs.
- **Extending context.** Models trained on short texts can be stretched to longer ones by rescaling the rotation speeds, as in position interpolation (Chen and colleagues, 2023) and YaRN (Peng and colleagues, 2023).

**Common failure.** Mixing up radians and degrees. Libraries use radians: a full turn is $2\pi$.

?? Why does rotating queries and keys by their positions give relative-position attention?
- Rotation makes vectors longer.
- *Rotations add angles, so the dot product between the two depends on the difference between positions, not on each one.
- Complex numbers cannot be compared.
- It removes the need for softmax.
>> The angle of position $m$ and the opposite angle of position $n$ combine into an angle for $m - n$.

## 5
**In language models.** Su and colleagues (2021) introduced rotary position embedding in the RoFormer paper. It encodes position by rotating pairs of features at a range of speeds, and it became the standard in many open models. Extending it to longer contexts, by changing the frequencies, is an active topic ([[long-context]]).

**Complex-valued networks.** Trabelsi and colleagues (2018) built "deep complex networks", with complex convolutions and normalisation, and showed good results on tasks such as music and speech where phase matters. Arjovsky, Shah and Bengio (2016) used complex unitary matrices to keep a recurrent network's signals stable ([[unitary]]). Complex networks have not replaced real ones in mainstream models, partly because hardware and libraries are built for real numbers and because the benefit is task-specific.

**Quantum.** In quantum computing, amplitudes are complex, and the phases are what produce interference, so complex numbers are not a convenience but the structure of the theory ([[qubit]], [[interference]]). Simulating $n$ qubits on classical hardware means storing $2^n$ complex numbers ([[tensor-product]]).

**Not yet understood.** Whether complex or rotation-based representations can help models handle periodic things such as time, angles and music better than real numbers; how best to extend rotary methods to very long contexts; and how to make complex arithmetic cheap on AI hardware.

?? What did Su and colleagues (2021) introduce?
- A new tokeniser.
- *Rotary position embedding, which encodes position by rotating pairs of features.
- A complex-valued optimiser.
- A way to remove positions altogether.
>> It made attention scores depend on relative position by using rotations.

@@ unitary
say: A unitary matrix turns a complex vector without changing its length, so total probability stays exactly one and every step can be undone.
mixup: Unitary is not "any matrix with complex entries". It must preserve length exactly. Also, a quantum gate being unitary means it is reversible; the irreversible part of quantum computing is measurement, which is not a unitary step.
real: In 2016 Arjovsky, Shah and Bengio proposed "unitary evolution recurrent neural networks", a network whose repeating step is a unitary matrix, so that signals passing through many time steps keep their size instead of exploding or fading. The same maths is the rulebook of quantum computers: every gate on a quantum chip is a unitary matrix.

## 1
Picture a spinning plate on a table. Whatever you do to it, such as turning it, flipping it over or rotating it around, the plate stays the same size and the same shape. Nothing is stretched, nothing is lost. And any turn can be reversed by turning back.

A **unitary matrix** is the mathematical version of that, for arrows that can have both a length and a turn (complex arrows). It moves a vector but never changes how long it is. Think of a bag with a fixed amount of sand: you can slosh the sand around between buckets, but the total never changes.

That is exactly what a quantum computer needs. The probabilities of every outcome must always add up to one hundred per cent, and no operation may create or destroy probability. A unitary matrix is the only kind of step that keeps that promise, and it can always be run backwards.

?? What does a unitary matrix never change?
- The direction of a vector.
- The position of a vector.
- *The length of a vector.
- The number of entries.
>> Unitary steps turn or mix a vector but keep its length, so the total probability stays one.

## 2
A **unitary matrix** $U$ is a square matrix of [[complex-numbers|complex numbers]] whose columns are orthonormal ([[orthogonality]]). Equivalent statements:

- $U^\dagger U = I$, where $U^\dagger$ is the **conjugate transpose**: flip the matrix over its diagonal and replace each entry by its complex conjugate.
- $U$ preserves the norm: $\|Ux\| = \|x\|$ for every vector $x$ ([[norms]]).
- Its [[inverse]] is $U^\dagger$.

Real unitary matrices are the familiar **orthogonal** matrices: rotations and reflections. Complex ones can also shift phases.

**Why it matters.** A qubit's state is a vector of two complex numbers whose squared lengths add to 1 ([[qubit]]). Each [[quantum-gates|gate]] must keep that sum at 1 and be reversible, so each gate is unitary. A chain of gates is a product of unitaries, which is again unitary, so a whole circuit is one big unitary.

**What it is not.** It is not a stretch or a squash: its [[determinant]] has length exactly 1. And it is not a measurement. Measuring a qubit forces it to pick an outcome and cannot be undone.

**How to think about it.** A unitary is a rotation of a complex space. It preserves lengths and angles between vectors, so it preserves the information. Because rotations are easy to undo and impossible to blow up, they are the natural steps for any process that must conserve something. That includes quantum mechanics, and it includes neural networks that need stable signals through many layers ([[vanishing]]). It builds on [[matrix]], [[complex-numbers]], [[norms]] and [[inverse]], and it is used directly by [[quantum-gates]].

?? What is the inverse of a unitary matrix U?
- It is 1/U in each entry.
- It may not exist.
- *Its conjugate transpose.
- The same matrix, always.
>> $U^\dagger U = I$ means $U^\dagger$ undoes $U$, so no solving is needed.

## 3
**The Hadamard gate.** The most used one-qubit gate is

$$H = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}.$$

**Check it is unitary.** All entries are real, so $H^\dagger$ is the ordinary transpose, which equals $H$ here. Multiply:

$$H H = \frac{1}{2}\begin{pmatrix} 1+1 & 1-1 \\ 1-1 & 1+1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$

So $H^\dagger H = I$. It is its own inverse, applying it twice returns the original state.

**Apply it.** To the state $(1, 0)$ it gives $(1/\sqrt{2}, 1/\sqrt{2})$. The squared lengths are $1/2 + 1/2 = 1$. Probability is conserved: a 50% chance of each outcome.

**A phase gate.** The matrix with rows $(1, 0)$ and $(0, i)$ turns the second part by a quarter-turn. Apply it to $(1/\sqrt{2}, 1/\sqrt{2})$ and you get $(1/\sqrt{2}, i/\sqrt{2})$. The length of the second entry, $|i|/\sqrt{2}$, is still $1/\sqrt{2}$, so the probabilities are unchanged, but the phase moved. Later gates can turn that hidden phase into a visible difference ([[interference]]).

**A non-example.** The matrix with rows $(1, 1)$ and $(0, 1)$ sends $(0, 1)$ to $(1, 1)$. Length grew from 1 to $\sqrt{2}$, so it is not unitary.

?? The matrix with rows (1, 1) and (0, 1) sends (0, 1) to (1, 1). Why is it not unitary?
- It has a zero in it.
- *The vector's length changed from 1 to the square root of 2.
- It is too small.
- It has no real entries.
>> A unitary matrix must keep every vector's length fixed.

## 4
```python
import numpy as np
from scipy.linalg import expm

H = np.array([(1, 1), (1, -1)]) / np.sqrt(2)
def is_unitary(U, tol=1e-10):
    return np.allclose(U.conj().T @ U, np.eye(len(U)), atol=tol)
print(is_unitary(H))                           # True

# Any Hermitian matrix G gives a unitary exp(-i t G)
G = np.array([(0, 1), (1, 0)], dtype=complex)  # Pauli X
U = expm(-1j * 0.3 * G)
print(is_unitary(U))                           # True
```

**Where the numbers come from.** The Schrödinger equation says quantum states evolve as $e^{-iHt}$ for a Hermitian $H$, and the exponential of $i$ times a Hermitian matrix is always unitary. Hardware gates are tuned pulses that implement such a unitary approximately ([[qubit-hardware]]).

**Costs.** A general unitary on $n$ qubits is a $2^n \times 2^n$ matrix, so writing it down is hopeless beyond about 15 qubits. Simulators apply small gates to the state directly instead ([[statevector-sim]], [[tensor-product]]). Compilers break big unitaries into a handful of standard gates ([[transpiling]]).

**Unitary layers in networks.** Frameworks offer orthogonal and unitary parametrisations, such as PyTorch's `torch.nn.utils.parametrizations.orthogonal`, which keeps a weight matrix on the set of orthogonal matrices during training. Common recipes build the matrix from a matrix exponential, a Cayley transform or a product of simple rotations.

**Failure modes.** Rounding errors make a matrix drift away from unitary after many products, so check `U†U - I` and re-orthogonalise. Real gates are noisy, so the real operation is only close to the ideal unitary ([[decoherence]], [[error-mitigation]]).

?? Why is the exponential of i times a Hermitian matrix always unitary?
- Because exponentials are always small.
- Because Hermitian matrices are the identity.
- *The conjugate transpose of the exponential is the exponential with the opposite sign, so multiplying them gives the identity.
- It is only true for real matrices.
>> $(e^{-iGt})^\dagger = e^{+iGt}$ when $G$ is Hermitian, and the two exponentials cancel.

## 5
**In recurrent networks.** Arjovsky, Shah and Bengio (2016) built recurrent networks with unitary transition matrices to stop gradients from exploding or vanishing over long sequences. Wisdom and colleagues (2016) gave a way to learn the full set of unitary matrices instead of a restricted family, and Jing and colleagues (2017) offered an efficient parametrisation. Lezcano-Casado and Martinez-Rubio (2019) showed how to optimise on the orthogonal and unitary sets using the matrix exponential, cheaply. Despite elegant maths, transformers largely replaced recurrent networks, so unitary layers are now a niche tool.

**In quantum computing.** The Solovay-Kitaev theorem says that a small fixed set of gates can approximate any unitary to a chosen accuracy with a modest number of gates, which is why quantum compilers can work at all ([[quantum-circuits]]). Finding short, hardware-friendly sequences for a given unitary is an active task, and machine learning is being tried as a way to do it ([[ai-for-quantum]]).

**Open problems.** How to build unitaries of useful size that real, noisy hardware applies accurately and fast; whether unitary or norm-preserving layers can improve stability of very deep or very long-context models; and how to learn a unitary from data efficiently when the matrix has exponentially many entries.

?? Why did Arjovsky, Shah and Bengio (2016) use unitary matrices in a recurrent network?
- To make the network quantum.
- *To keep signals the same size through many time steps, avoiding exploding or vanishing gradients.
- To remove the need for training.
- To shorten the text.
>> A unitary step cannot stretch or shrink a vector, so repeated steps do not blow up or fade.

@@ tensor-product
say: The tensor product joins two spaces into one larger space whose size is the product of the two: one qubit needs two numbers, two qubits need four, three need eight.
mixup: The tensor product is not the ordinary product of two numbers, and not the dot product. It takes two vectors and builds a larger one, containing every pairing of their entries. Also, most vectors in the joint space are not tensor products of two smaller ones: those are the entangled states.
real: In October 2019 Google reported that its 53-qubit Sycamore chip had run a sampling task in about 200 seconds. A classical computer that stored every amplitude of a 53-qubit state would need $2^{53}$, about nine thousand trillion, complex numbers, which is many petabytes. The doubling with each qubit comes from the tensor product, and it is why simulating a quantum computer is hard.

## 1
You are ordering lunch. There are 3 mains and 4 drinks. How many different lunches can you make? $3 \times 4 = 12$. Every main can go with every drink, so you do not add the options, you multiply them.

Now imagine two small machines, each with its own dial. One machine's dial has 2 positions and the other's has 2. Together, you have 4 combined settings: both off, first on, second on, both on. Add a third machine and there are 8. Ten machines have 1,024 settings. Thirty have over a billion.

The **tensor product** is the maths of joining separate things into one system like this. The combined system keeps a slot for every pairing. For quantum bits, each slot holds a number, so the list of numbers needed doubles with every qubit you add. This is the secret behind both the power of quantum computers and the difficulty of imitating them on ordinary ones.

?? How many combined settings do 5 two-position switches have?
- 10
- 25
- *32
- 64
>> Each extra switch doubles the count: $2^5 = 32$.

## 2
The **tensor product** of two vectors $u$ (length $m$) and $v$ (length $n$) is a longer vector of length $mn$ holding every product $u_i v_j$. It builds one large [[vector-spaces|vector space]] from two smaller ones, and its dimension is the product of the two dimensions.

In quantum computing, the state of two qubits is a vector in the tensor product of the two single-qubit spaces. One qubit has 2 amplitudes; $n$ qubits have $2^n$ ([[qubit]], [[superposition]]).

**Matrices too.** If $A$ acts on the first system and $B$ on the second, then $A \otimes B$ acts on both at once, and $(A \otimes B)(u \otimes v) = (Au) \otimes (Bv)$. To act on only the first qubit, use $A \otimes I$ ([[matrix]]).

**What it is not.** It is not multiplication of numbers and not a dot product, which shrinks two vectors to one number. And it is not the whole story of a joint system: a vector of length $mn$ is not always a product of two smaller vectors. When it is not, the parts cannot be described separately, and the state is **entangled** ([[entanglement]]).

**How to think about it.** Think of "and": the joint system is described by what the first part is doing *and* what the second is doing, for every combination. This is why the description grows exponentially with the number of parts, and why quantum states are expensive to store classically. The same exponential growth is why tensors in machine learning can be enormous, and why people compress them with "tensor networks". It builds on [[vector-spaces]] and [[matrix]] and leads to [[entanglement]] and [[statevector-sim]].

?? Two qubits are described by how many complex numbers (amplitudes)?
- 2
- 3
- *4
- 8
>> The joint space has dimension $2 \times 2 = 4$.

## 3
**Building the product.** For $u = (a, b)$ and $v = (c, d)$:

$$u \otimes v = (ac,\; ad,\; bc,\; bd).$$

Take $|0\rangle = (1, 0)$ and $|1\rangle = (0, 1)$. Then $|0\rangle \otimes |1\rangle = (0, 1, 0, 0)$, which physicists write $|01\rangle$. The four basis states are $|00\rangle, |01\rangle, |10\rangle, |11\rangle$.

**A superposition.** The state $(1/\sqrt{2}, 1/\sqrt{2})$ on each of two qubits gives

$$\left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right) \otimes \left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right) = \left(\tfrac12, \tfrac12, \tfrac12, \tfrac12\right).$$

Each of the four outcomes has probability $(1/2)^2 = 1/4$.

**Not every vector is a product.** Try to write $(1/\sqrt{2}, 0, 0, 1/\sqrt{2})$ as $(a,b) \otimes (c,d)$. You need $ac = 1/\sqrt{2}$, $ad = 0$, $bc = 0$ and $bd = 1/\sqrt{2}$. If $ad = 0$, then $a = 0$ or $d = 0$. But $a = 0$ breaks $ac = 1/\sqrt{2}$, and $d = 0$ breaks $bd = 1/\sqrt{2}$. So it is impossible: this is an entangled state.

**How fast it grows.** Storing $2^n$ amplitudes at 8 bytes each (single-precision complex):

| Qubits | Amplitudes | Memory |
|---|---|---|
| 10 | 1,024 | 8 KB |
| 30 | about 1.07 billion | about 8.6 GB |
| 50 | about $1.1 \times 10^{15}$ | about 9 PB |

?? Can the state (1/sqrt2, 0, 0, 1/sqrt2) be written as a tensor product of two one-qubit states?
- Yes, as (1, 0) tensor (0, 1).
- Yes, as the state with every amplitude equal.
- *No. No choice of the four numbers a, b, c, d can match it, so it is entangled.
- Only if the qubits are far apart.
>> The conditions $ad = 0$, $bc = 0$, $ac \ne 0$ and $bd \ne 0$ contradict each other.

## 4
```python
import numpy as np
zero = np.array([1, 0]); one = np.array([0, 1])
print(np.kron(zero, one))                      # [0 1 0 0]  = |01>

H = np.array([(1, 1), (1, -1)]) / np.sqrt(2)
I = np.eye(2)
HI = np.kron(H, I)                             # H on qubit 0 of 2 (4x4)

def apply_1q(state, gate, k, n):
    """Apply a 2x2 gate to qubit k of an n-qubit state without building a 2^n matrix."""
    psi = state.reshape([2] * n)
    psi = np.tensordot(gate, psi, axes=([1], [k]))   # gate acts on axis k
    psi = np.moveaxis(psi, 0, k)
    return psi.reshape(-1)
```

**The trick.** Building $I \otimes \dots \otimes H \otimes \dots \otimes I$ for $n$ qubits costs $4^n$ memory and time. Reshaping the state vector into an $n$-dimensional tensor of shape $(2, 2, \dots, 2)$ and contracting the gate along one axis costs only about $2^n$ ([[tensors]], [[big-o]]). This is what simulators do ([[statevector-sim]]).

**Practical numbers.** A laptop with 16 GB of memory can simulate about 30 qubits at 8 bytes per amplitude, fewer if the simulator keeps a second copy of the state. A GPU server with hundreds of gigabytes reaches the mid-30s. Each added qubit doubles memory, so 40 qubits already needs terabytes.

**Ordering matters.** Libraries differ in whether qubit 0 is the leftmost or rightmost factor ("big-endian" or "little-endian"). Mixing conventions is a classic source of results that look like the circuit run backwards.

**Debugging.** Check with two or three qubits where you can write the full matrix, and compare. Verify that the norm stays at 1 after every gate.

?? Why does applying a gate by reshaping the state into an n-axis tensor beat building the full matrix?
- It avoids using complex numbers.
- *It costs about $2^n$ memory and time instead of $4^n$ for the full $2^n \times 2^n$ matrix.
- It makes the gate non-unitary.
- It only works for one qubit.
>> The gate touches one axis of the tensor, so you never form the huge Kronecker product.

## 5
**Tensor networks.** Rather than storing the whole exponentially large vector, tensor-network methods write it as a web of small tensors joined together. White's density matrix renormalisation group (1992) did this for one-dimensional quantum systems and is still a leading method. A "matrix product state" is the simplest form of the idea. Oseledets (2011) introduced the closely related tensor-train decomposition for general high-dimensional arrays.

**In machine learning.** Novikov and colleagues (2015) compressed the fully connected layers of a network by storing their weights in tensor-train form. Stoudenmire and Schwab (2016) trained models that were themselves tensor networks, borrowing methods from physics ([[tensors]]).

**Quantum advantage and simulation.** After Google's 2019 claim, several groups used tensor-network methods and large classical computers to simulate the same circuits more cheaply than first estimated, narrowing the gap ([[quantum-advantage]], [[quantum-simulation]]). The result shows how much the cost depends on how entangled the state really is: little entanglement means a compact tensor network, heavy entanglement means exponential cost.

**Open questions.** How to choose the network structure automatically; which learning tasks really have the structure that tensor networks exploit; and where the boundary lies between quantum states that classical methods can handle and those they cannot.

?? What makes tensor-network methods cheap for some quantum states?
- They ignore the qubits.
- They remove complex numbers.
- *Low entanglement means the state can be written as small linked tensors instead of one exponentially large vector.
- They use more qubits.
>> The cost grows with the amount of entanglement, not simply with the number of qubits.

@@ fourier
say: The Fourier transform rewrites a signal as a mix of pure waves of different frequencies, which exposes any repeating pattern hidden inside it.
mixup: The Fourier transform does not lose the signal or make a summary of it: it is a reversible change of viewpoint, from "what happens at each moment" to "how much of each frequency is present". It also says nothing about when a frequency happens unless you cut the signal into short windows first.
real: Joseph Fourier presented his ideas about heat flow in 1807 and published his treatise on the theory of heat in 1822, claiming that almost any function could be built from sine and cosine waves. In 1965 James Cooley and John Tukey published the fast Fourier transform, which cut the cost of the calculation from roughly $N^2$ to $N \log N$ steps. Speech models such as Whisper still begin by turning audio into a picture of its frequencies over time.

## 1
When an orchestra plays, you hear one sound. But a trained ear can pick out the deep cello, the middle clarinet and the high flute inside it. The single sound wave that reaches your ear is a sum of many simpler waves.

The **Fourier transform** is the way to do that separation with numbers. You give it a recording, a list of how loud the air pressure was at each moment, and it hands back a list of ingredients: "a lot of 200 vibrations per second, a bit of 440, almost none of 1,000".

Looking at a signal as ingredients often shows what you could not see before. A heartbeat's rhythm, a hum in an audio recording, the pitch of a voice, or a repeating pattern in a stock price becomes a clear spike. And nothing is thrown away: from the ingredients you can rebuild the original exactly.

?? What does the Fourier transform give you for a recording?
- The loudest moment.
- *The amounts of each frequency that, mixed together, make up the sound.
- A shorter version of the sound.
- The words being spoken.
>> It is a change of viewpoint from time to frequency, and it can be reversed.

## 2
The **Fourier transform** expresses a signal as a sum of waves. Each wave has a frequency, an amount (amplitude) and a starting point (phase). The result is the signal's **spectrum**: how much of each frequency is present.

Each frequency is measured with a rotating [[complex-numbers|complex number]]: the signal is multiplied by a spinning arrow of that frequency and the products are added up (an [[integrals|integral]] for continuous signals, a sum for samples). If the signal has a component at that frequency, the products keep lining up and add to something large. If not, they cancel to nearly zero.

**Why it matters.** Many signals are simple in frequency but messy in time. Audio, radio, images (JPEG uses a cousin of it), vibration, brain waves and weather all become easier to filter, compress and compare. Also, a slow operation in time, convolution, becomes simple multiplication in frequency ([[convolution]]).

**What it is not.** It does not say when something happened, only how much of each frequency occurred in the stretch you analysed. To see changes over time, analyse short windows one after another, giving a spectrogram. And the "fast Fourier transform" is not a different transform, just a fast way to calculate it.

**How to think about it.** Same signal, two descriptions: a list of heights over time, or a list of frequencies with strengths. The transform converts between them, as an orthogonal change of basis ([[orthogonality]], [[vector-spaces]]). In AI it appears in audio models, in fast convolution, in some attention-free sequence models ([[ssm]]), and in encodings that help networks learn fine detail. It leads to the [[qft]], the heart of Shor's algorithm.

?? Why can't a single Fourier transform of a whole song tell you when a note was played?
- It forgets the notes.
- It only works on silence.
- *It reports how much of each frequency occurs overall, not the time at which it occurs.
- Music has no frequencies.
>> Timing is spread across the phases of the waves; windowing is needed to track change.

## 3
**A tiny transform by hand.** Take four samples of a wave: $x = (1, 0, -1, 0)$. This is a cosine that completes one cycle over the four points. The discrete Fourier transform is

$$X_k = \sum_{n=0}^{3} x_n\, e^{-2\pi i\, kn/4}.$$

The spinning factors for $k = 1$ are $1, -i, -1, i$ (quarter-turns). So

- $X_0 = 1 + 0 - 1 + 0 = 0$ (no constant offset).
- $X_1 = 1\cdot 1 + 0\cdot(-i) + (-1)(-1) + 0\cdot i = 2$.
- $X_2$: factors are $1, -1, 1, -1$, giving $1 - 0 - 1 - 0 = 0$.
- $X_3$: factors are $1, i, -1, -i$, giving $1 + 0 + 1 + 0 = 2$.

So $X = (0, 2, 0, 2)$. All the strength sits at frequency 1. Frequency 3 is the mirror image of frequency 1 for real signals, as expected.

**Reading the result.** With $N$ samples taken at $f_s$ samples per second, bin $k$ stands for the frequency $k f_s / N$. You can only see frequencies up to half the sampling rate (the Nyquist limit); faster waves fold back and masquerade as slower ones.

**Why the fast version matters.** The direct sum costs about $N^2$ multiplications. For one million samples that is $10^{12}$. The fast Fourier transform needs about $N \log_2 N \approx 2 \times 10^7$, about 50,000 times fewer ([[big-o]]).

?? A signal has 1,000 samples taken 1,000 times per second. What frequency does bin k = 50 represent?
- 5 Hz
- 20 Hz
- *50 Hz
- 500 Hz
>> Frequency = k × (sampling rate) / N = 50 × 1,000 / 1,000 = 50 Hz.

## 4
```python
import numpy as np
fs = 1000                                     # samples per second
t = np.arange(0, 1, 1 / fs)
x = np.sin(2*np.pi*50*t) + 0.5*np.sin(2*np.pi*120*t) + 0.2*np.random.randn(len(t))
X = np.fft.rfft(x * np.hanning(len(x)))       # window to reduce leakage
freqs = np.fft.rfftfreq(len(x), d=1 / fs)
print(freqs[np.argsort(np.abs(X))[-2:]])      # the two strongest frequencies: 50 and 120
```

**Things that go wrong.**

- **Aliasing**: sample below twice the highest frequency and it folds into a false lower one. Filter before sampling.
- **Leakage**: cutting a wave mid-cycle smears energy across neighbouring bins. A smooth window (Hann) reduces this.
- **Resolution**: frequency detail is $f_s/N$, so seeing small differences needs longer recordings. Time detail needs shorter windows. You cannot have both fully.

**In AI systems.**

- **Speech**: Whisper (Radford and colleagues, 2022) turns audio into a log-mel spectrogram, with 25 ms windows moved 10 ms at a time and 80 frequency bands, before the neural network sees it ([[speech]]).
- **Fast convolution**: convolving two sequences of length $n$ takes $n^2$ directly, but about $n \log n$ by multiplying their transforms.
- **Images**: spectra reveal repeated texture and compression artefacts.

**Debugging.** Plot the spectrum. A spike at 50 or 60 Hz is mains hum. Energy piled at the top suggests aliasing. Check the sampling rate you assumed against the file.

?? Why is a window such as the Hann window applied before a Fourier transform?
- To make the signal louder.
- To remove the need for sampling.
- *To reduce leakage that appears when a wave is cut mid-cycle.
- To make the transform exact.
>> Tapering the edges of the segment avoids sharp jumps that smear energy across frequency bins.

## 5
**History.** Fourier's 1822 treatise made the claim; Gauss had used a fast algorithm for orbit calculations around 1805 without publishing it widely. Cooley and Tukey (1965) made the method famous, and it is regularly named among the most important algorithms of the twentieth century.

**In deep learning.** Rahimi and Recht (2007) showed that random Fourier features can approximate kernel methods ([[kernels]]). Rahaman and colleagues (2019) found that networks learn low-frequency parts of a function first, a "spectral bias". Tancik and colleagues (2020) showed that feeding inputs through Fourier features lets coordinate-based networks capture fine detail, which became standard in neural scene models. Li and colleagues (2020) proposed the Fourier neural operator, which learns to solve families of partial differential equations by working in frequency space ([[ai-for-science]], [[weather-ai]]).

**Instead of attention.** Lee-Thorp and colleagues (2021) replaced attention in a BERT-style model by Fourier transforms (FNet) and kept most of the accuracy at much higher speed. Poli and colleagues (2023) built Hyena, which uses long convolutions computed by fast Fourier transforms as a sub-quadratic alternative to attention ([[ssm]], [[attention]]).

**Quantum.** The quantum Fourier transform, built from far fewer gates than the classical one has operations, powers phase estimation and Shor's algorithm ([[qft]], [[shor]]).

**Open questions.** Whether frequency-based mixing can match attention for language at scale, and how to build networks that handle both time and frequency detail without a hand-picked window.

?? What did the FNet paper (Lee-Thorp and colleagues, 2021) do?
- Replaced the vocabulary with sound waves.
- *Replaced attention layers with Fourier transforms and kept much of the accuracy while running faster.
- Proved attention is optimal.
- Used the transform to encrypt data.
>> Mixing tokens with a fixed Fourier transform is a cheap stand-in for learned attention.

@@ change-of-variables
say: When you transform a random quantity, its probability density must be rescaled by how much the transformation stretches space, so the total probability stays exactly one.
mixup: A density is not a probability, and it does not simply carry over when you apply a function. Pushing a density through $y = f(x)$ does not give $p(f(x))$: you must also divide by how much $f$ stretches space at that point.
real: In 2015 Danilo Rezende and Shakir Mohamed introduced "normalising flows" for variational inference: a simple density is bent through a chain of invertible steps, and the change-of-variables formula keeps track of exactly how the density changes. Dinh and colleagues (2016) and Kingma and Dhariwal (2018) built image models this way, so that the exact probability of an image could be computed.

## 1
Imagine a field of sand spread evenly, one kilo per square metre, on a sheet of stretchy rubber. Now stretch the rubber to twice the length. The same sand is spread over twice the area, so each square metre now holds only half a kilo. Nothing was added or lost: the total stayed the same, but the sand per unit area fell.

Probability behaves like that sand. A **density** says how thickly probability is spread at each spot. If you change the quantity you are measuring, by converting kilometres to miles, or squaring it, or running it through a neural network, the spots move and the rubber stretches. To keep the total at exactly one, the density must be thinned where space is stretched and thickened where it is squashed.

The **change of variables** rule is the exact recipe for this: divide the old density by the local stretch factor.

?? A random length in metres is converted to centimetres (multiplying by 100). What happens to its density?
- It is multiplied by 100.
- It stays the same.
- *It is divided by 100, since the same probability is now spread over a 100 times longer scale.
- It becomes zero.
>> Stretching the scale by 100 thins the density by 100, so the total stays 1.

## 2
Let $X$ have density $p_X(x)$ and let $Y = f(X)$, where $f$ is smooth and can be undone (invertible). Then

$$p_Y(y) = p_X\big(f^{-1}(y)\big)\;\left|\frac{d f^{-1}}{dy}\right| = \frac{p_X(x)}{|f'(x)|} \quad \text{at } x = f^{-1}(y).$$

The factor $|f'(x)|$ is the local stretch: how much $f$ magnifies a tiny interval near $x$. For several dimensions the stretch becomes the absolute [[determinant]] of the [[jacobian]], the matrix of all [[partial-derivative|partial derivatives]]:

$$p_Y(y) = \frac{p_X(x)}{|\det J_f(x)|}.$$

**Why it matters.** It is how exact probabilities survive a transformation. It is what lets you turn a simple density, such as a bell curve, into a complex one by a learned invertible map, while still being able to compute the probability of any data point ([[densities]], [[flows]]).

**What it is not.** It does not apply to arbitrary functions: $f$ must be one-to-one, otherwise you must add up the contributions of every input that lands on the same output. And it applies to densities of continuous values, not to probabilities of discrete outcomes, which need no rescaling.

**How to think about it.** Probability is conserved, like mass. A density is probability per unit volume, so if volume changes, density changes inversely. The determinant is the volume change. It builds on [[densities]] and [[determinant]], and it is the engine of [[flows]] and a close relative of the ideas behind diffusion and flow matching ([[flow-matching]], [[diffusion]]).

?? Why must the density be divided by the determinant of the Jacobian?
- To make the density smaller for no reason.
- To make training faster.
- *Because the transformation changes volumes, and probability per unit volume must change inversely to keep the total at one.
- Because determinants are always larger than one.
>> Where space stretches, the same probability is spread thinner.

## 3
**One dimension.** Let $X$ be uniform on $[0, 1]$, density 1. Define $Y = 2X + 1$, so $Y$ lies on $[1, 3]$. The stretch factor is $f'(x) = 2$, so $p_Y(y) = 1/2$ on $[1, 3]$. Check: height $\tfrac12$ times width 2 gives total 1.

**A non-linear map.** Let $Y = X^2$ on $[0, 1]$. Here $f'(x) = 2x$, and $x = \sqrt{y}$, so

$$p_Y(y) = \frac{1}{2\sqrt{y}}, \quad 0 < y \le 1.$$

Squaring squashes numbers together near 0 (where $f'$ is small), so density is high there. Check the total: $\int_0^1 \frac{1}{2\sqrt{y}}\,dy = \big[\sqrt{y}\big]_0^1 = 1$.

**Two dimensions.** Scale both axes: $y_1 = 2x_1$, $y_2 = 3x_2$. The Jacobian determinant is $2 \times 3 = 6$, so the density at every output point is the input density divided by 6.

**The log form used in practice.**

$$\log p_Y(y) = \log p_X(x) - \log|\det J_f(x)|.$$

Take $x$ drawn from a standard normal and $y = 3x + 2$: you must subtract $\log 3 \approx 1.10$ from the log-density, and the result is the normal distribution with mean 2 and standard deviation 3.

?? X is uniform on [0, 1]. What is the density of Y = 4X on [0, 4]?
- 4
- 1
- *0.25
- 0.5
>> The stretch is 4, so the density is 1/4, and 0.25 × 4 = 1.

## 4
```python
import torch, torch.nn as nn

class AffineCoupling(nn.Module):
    """RealNVP-style layer: invertible, with a cheap log-determinant."""
    def __init__(self, d):
        super().__init__()
        self.net = nn.Sequential(nn.Linear(d // 2, 128), nn.ReLU(), nn.Linear(128, d))
    def forward(self, x):
        x1, x2 = x.chunk(2, dim=-1)
        s, t = self.net(x1).chunk(2, dim=-1)
        y2 = x2 * torch.exp(s) + t               # scale and shift the second half
        logdet = s.sum(dim=-1)                   # triangular Jacobian: sum of the log-scales
        return torch.cat([x1, y2], dim=-1), logdet
    def inverse(self, y):
        y1, y2 = y.chunk(2, dim=-1)
        s, t = self.net(y1).chunk(2, dim=-1)
        return torch.cat([y1, (y2 - t) * torch.exp(-s)], dim=-1)

# Training: maximise log p(x) = log N(z; 0, I) + sum of logdets, where z = f(x)
```

**Design rules.** A good flow layer must be (1) invertible, (2) cheap to invert, and (3) have a cheap Jacobian determinant. The coupling layer meets all three by leaving half the variables unchanged, so the Jacobian is triangular and the determinant is a sum rather than an $n^3$ calculation ([[big-o]]). Layers are stacked, with the halves swapped between layers, and the log-determinants add.

**Practicalities.**

- **Dequantisation.** Images are stored as integers, but a density needs continuous values, so small noise is added to each pixel.
- **Scores.** Results are reported in bits per dimension, which is the negative log-likelihood converted to bits per pixel value.
- **Stability.** Large scales $e^s$ can blow up, so $s$ is often squashed with a $\tanh$.

**Libraries.** PyTorch's `torch.distributions.TransformedDistribution` applies the formula to any chain of transforms for you, and packages such as `nflows` and `zuko` provide ready-made flows.

**Failure modes.** A flow assigns high density to inputs that look nothing like its data in some cases, so likelihood alone is not a reliable out-of-distribution detector, as Nalisnick and colleagues (2019) found.

?? Why does an affine coupling layer have a cheap log-determinant?
- It has no parameters.
- *Half the variables pass through unchanged, so the Jacobian is triangular and its log-determinant is the sum of the log-scales.
- It skips the log.
- It uses a random determinant.
>> A triangular matrix has a determinant equal to the product of its diagonal.

## 5
**The flow family.** Tabak and Vanden-Eijnden (2010) and Rezende and Mohamed (2015) set up the idea of building complex densities by chaining invertible maps. Dinh and colleagues (NICE, 2014; RealNVP, 2016) and Kingma and Dhariwal (Glow, 2018) made it practical for images, with exact likelihoods and fast sampling. Chen and colleagues (2018) took the limit of infinitely many small steps, giving a continuous flow defined by a differential equation in which the log-density changes by the trace of the Jacobian, and Grathwohl and colleagues (2018) made that trace cheap to estimate. Papamakarios and colleagues (2021) wrote a thorough review.

**Why diffusion overtook them.** On image quality, diffusion models passed flows around 2020 and 2021, partly because flows' invertibility requirement restricts the networks they can use. But the connection remained: Song and colleagues (2021) showed that every diffusion model has a deterministic "probability flow" version defined by an equation of exactly this kind. Lipman and colleagues (2022) and Albergo and Vanden-Eijnden (2022) introduced flow matching, which trains a continuous flow without computing determinants at all, and now underlies many image and video generators ([[flow-matching]], [[generative]]).

**Open questions.** Whether flows can regain an edge where exact likelihoods are valuable, such as in science and in uncertainty estimates; how to build very expressive invertible layers; and why exact likelihood is sometimes a poor guide to sample quality.

?? What did flow matching (2022) change compared with classical normalising flows?
- It required a larger determinant.
- *It trains a continuous flow without computing Jacobian determinants during training.
- It removed noise from generative models.
- It only works for text.
>> It learns the velocity of the transformation directly by regression, avoiding the determinant.

@@ conjugate-priors
say: A conjugate prior is a starting belief of a form that, after updating on evidence with Bayes' theorem, stays in the same family, so the update is just adding up counts.
mixup: A conjugate prior is chosen for mathematical convenience, not because it is the truth. It is a good tool when it fits your real beliefs, and a poor one when it does not. The data still dominate as they pile up, but with little data the prior matters.
real: Thomas Bayes' essay on chances, published after his death in 1763 with additions by Richard Price, solved the problem of learning the unknown chance of an event from the number of times it did and did not happen. The answer, started from a flat prior, is a beta distribution. Today the same pair, beta and binomial, drives many simple A/B tests of click rates and the "Thompson sampling" method for choosing which version to show.

## 1
You find a coin. You do not know if it is fair. Before flipping it, you hold a loose belief: "probably about even, but I am not sure". Then you flip it 10 times and see 7 heads. Your belief shifts towards heads, though not all the way, because 10 flips is not much.

Here is the happy surprise. If you describe your belief the right way, as imaginary flips you have already seen, then updating is nothing but counting. A belief of "I have seen 2 heads and 2 tails" becomes, after 7 real heads and 3 real tails, "I have seen 9 heads and 5 tails". You add the new counts to the old ones, and you are done.

That is what a **conjugate prior** is. It is a way of writing down your belief so that new evidence just adds to it, and the belief keeps the same shape. No heavy calculation, and you can keep updating one observation at a time.

?? You start with the belief "2 heads and 2 tails seen", then see 7 heads and 3 tails. What is your updated belief in these terms?
- 7 heads and 3 tails.
- 2 heads and 2 tails.
- *9 heads and 5 tails.
- 14 heads and 6 tails.
>> The new counts are added to the pretend counts that encode the prior belief.

## 2
**Bayes' theorem** updates a prior belief with data: posterior is proportional to prior times likelihood ([[bayes]]). In general the posterior is a messy new shape that needs computer work. A prior is **conjugate** to a likelihood when the posterior comes out in the same family as the prior, with just the parameters changed.

**The classic pairs** ([[dist-zoo]]):

| Data (likelihood) | Conjugate prior | Update |
|---|---|---|
| Yes/no counts (binomial) | Beta($a$, $b$) | add successes to $a$, failures to $b$ |
| Event counts (Poisson) | Gamma | add total count and exposure |
| Category counts | Dirichlet | add each category's count |
| Normal data, known spread | Normal | combine means weighted by precision |

**Why it matters.** The update is exact, instant and needs no sampling, so it suits large streams of data, such as clicks. The prior's parameters read as "pretend observations", which makes it easy to explain: a Beta(1, 1) prior is "I have seen one success and one failure", meaning flat.

**What it is not.** Conjugacy does not mean the prior is right. It only means the maths is easy. And it only exists for simple models: most modern models, such as neural networks, have no conjugate form, which is why we need [[mcmc]] or approximations ([[approx-inference]]).

**How to think about it.** Your belief is a pile of pretend data. Evidence adds real data to the pile. As the real data grow, the pretend data matter less. This ties [[bayes]] to the families of distributions in [[dist-zoo]], and it is the simplest case of [[bayesian-ml]].

?? What do the parameters a and b of a Beta prior behave like?
- The mean and the variance.
- The learning rate and the batch size.
- *Pretend counts of successes and failures that have already been seen.
- The number of parameters.
>> The Beta update adds real successes to a and real failures to b.

## 3
**A click-rate example.** A new button might have any click rate between 0 and 1. Start flat, Beta(1, 1). In the first test, 2 of 10 visitors click.

$$\text{Posterior} = \text{Beta}(1 + 2,\; 1 + 8) = \text{Beta}(3, 9).$$

The mean of Beta($a$, $b$) is $a/(a+b)$, so the best guess is $3/12 = 0.25$. Compare the raw rate, 0.20: the prior pulled the estimate slightly towards the middle.

**Updating again.** A second test: 30 visitors, 6 clicks. Beta(3, 9) becomes Beta(3 + 6, 9 + 24) = Beta(9, 33), with mean $9/42 \approx 0.214$. Doing it in one go gives the same answer: 8 clicks in 40 visitors from a Beta(1, 1) start is Beta(9, 33). Order does not matter.

**Laplace's sunrise problem.** After $n$ successes in a row from a flat start, the chance the next one succeeds is $(n+1)/(n+2)$. After 3 sunrises, $4/5$; after a million, almost certain, but never exactly 1.

**Comparing two versions.** Version A: 20 clicks of 200 gives Beta(21, 181), mean $21/202 \approx 0.104$. Version B: 30 clicks of 200 gives Beta(31, 171), mean $31/202 \approx 0.153$. A computer can draw many samples from each and count how often B beats A. With these numbers, about 93% of the time, a direct statement like "there is a 93% chance B is better".

?? Starting from Beta(1, 1), you see 5 successes and 15 failures. What is the posterior mean?
- 0.25
- *About 0.27, from 6 divided by 22
- 0.5
- 0.20
>> The posterior is Beta(6, 16), with mean 6/(6 + 16) = 6/22 ≈ 0.27.

## 4
```python
import numpy as np
from scipy import stats

a0, b0 = 1, 1                                   # flat prior
A = stats.beta(a0 + 20, b0 + 180)               # 20 clicks, 180 non-clicks
B = stats.beta(a0 + 30, b0 + 170)
rng = np.random.default_rng(0)
pB_better = (B.rvs(100_000, random_state=rng) > A.rvs(100_000, random_state=rng)).mean()
print(round(pB_better, 2))                      # about 0.93
print(B.interval(0.95))                         # 95% credible interval

# Thompson sampling: show the version whose sampled rate is highest
def choose(posteriors, rng):
    return int(np.argmax([p.rvs(random_state=rng) for p in posteriors]))
```

**Other useful pairs.** Gamma-Poisson for rates (calls per hour). Dirichlet-multinomial for categories, as in topic models. Normal-normal, where the posterior mean is an average of the prior mean and the data mean, weighted by precision (one over variance), so more certain information counts for more.

**Practical points.**

- **Choosing the prior.** Flat Beta(1, 1) is a default, but with years of past tests a prior such as Beta(20, 180) ("about 10% with the weight of 200 observations") makes small tests far more sensible. Check how much your answer changes with the prior.
- **Peeking.** Bayesian updates stay valid as data arrive, but stopping the moment the result looks good still biases decisions; set decision rules in advance.
- **Credible, not confidence.** A 95% credible interval is a direct statement about the parameter given the prior and data ([[confidence-intervals]]).

**Failure modes.** A strongly wrong prior takes much data to unlearn. Independence assumptions can fail: users who see both versions are not independent trials. Without a conjugate form, fall back to sampling ([[mcmc]]).

?? What is the benefit of a Beta prior built from 200 past observations compared with Beta(1, 1)?
- It makes the maths harder.
- *It reflects what you already know, so small new tests are not over-read.
- It guarantees the right answer.
- It removes the need for data.
>> A prior with weight resists noise from small samples while the data can still override it.

## 5
**Origins and theory.** Bayes and Price (1763) gave the first case. Raiffa and Schlaifer (1961) introduced the term conjugate prior in their book on statistical decision theory. Diaconis and Ylvisaker (1979) characterised when an exponential-family likelihood has a conjugate prior whose posterior mean is linear in the data, tying the idea to the structure of the family.

**Where conjugacy still wins.** Thompson (1933) proposed sampling a belief and acting on it, now called Thompson sampling, and Chapelle and Li (2011) showed it performs very well in practice for online advertising and news recommendation, usually with Beta priors ([[bandits]]). Topic models such as LDA (Blei, Ng and Jordan, 2003) use Dirichlet priors with categorical data for fast updates.

**In deep learning.** Neural networks have no conjugate prior, but Gaussian approximations borrow from the same toolkit. Treating only the last layer in a Bayesian way keeps the extra cost small; Kristiadi, Hein and Hennig (2020) showed that even this light-touch treatment can reduce the over-confidence of ReLU networks. Laplace approximations make the weights near a trained solution look Gaussian ([[bayesian-ml]], [[uncertainty]]).

**Open questions.** How to choose informative priors for large models; how to get the speed of conjugate updates for richer models, for instance by combining conjugate parts with learned features; and how to make Bayesian prediction cheap enough for models with billions of weights.

?? What did Chapelle and Li (2011) show about Thompson sampling?
- It never works in practice.
- *It performs very well in online settings such as advertising, using beta posteriors.
- It requires no prior.
- It is slower than all other methods.
>> Sampling a rate from each version's posterior balances trying new options and using the best.

