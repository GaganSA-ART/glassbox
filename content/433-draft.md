@@ power
say: Power is the chance that a study will detect an effect that really exists, and it is decided before you collect any data by the effect size, the noise, the sample size and the bar you set for significance.
mixup: A non-significant result does not show there is no effect. If the study had low power, it would usually miss a real effect, so "no significant difference" often means "not enough data to tell".
real: Button and colleagues (2013) reviewed 49 meta-analyses in neuroscience, covering 730 individual studies, and estimated that the median statistical power of the studies in them was only about 21%. Studies that underpowered find real effects rarely, and when they do find one the effect tends to be overstated. The paper became a standard reference in debates about unreliable research.

## 1
Imagine you are looking for a friend in a crowd at a railway station. If you stand on a bench and have good light, you will spot them even from far away. If you stand at ground level and it is dusk, you may walk straight past them even though they are there.

The friend is the real effect. Your view is your study. A study with a bad view will often miss something that is really there, and that is not the friend's fault.

You can improve the view before you start. Stand higher (collect more data), look for someone easier to spot (a bigger effect), or wait for daylight (less noise). The chance that your study spots a real effect is called its **statistical power**.

?? A study finds no clear difference between two groups. What is the fair conclusion if the study was very small?
- The groups are definitely identical.
- *A small study might have missed a real difference, so we cannot tell yet.
- The study proves the treatment does not work.
- Small studies are always correct.
>> A small study has low power, so it often misses real effects and a "nothing found" result is weak evidence.

## 2
**Statistical power** is the probability that a [[hypothesis-tests|significance test]] reports a significant result when the effect is real. It is written $1 - \beta$, where $\beta$ is the chance of a miss (a false negative, or Type II error). A common target is 80%.

Four things set it, and moving any one moves power:

- **Effect size**: bigger real differences are easier to detect.
- **Noise**: more variation in the data hides the effect.
- **Sample size**: more data shrinks the noise in the averages.
- **Significance level** $\alpha$: a stricter bar (say 0.01 rather than 0.05) lowers power.

**Where you meet it.** Teams size every [[ab-test|A/B test]] with a power calculation before launching it: how many users do we need to see a 2% lift? Clinical trials do the same.

**What it is not.** It is not the p-value, and it is not the chance that your result is true. Power is a property of the *design*, worked out before the data exist. Calculating "observed power" afterwards from the p-value adds nothing.

**How to think about it.** A test has two ways to be wrong: crying wolf ($\alpha$, controlled by the threshold) and missing the wolf ($\beta$). Significance testing gives you control of the first. Power is how you manage the second. It joins to [[hypothesis-tests]] (which defines the test being powered) and to [[ab-test]] (where the calculation is routine), and it is closely related to [[confidence-intervals]]: a high-power study gives narrow intervals.

?? Which change lowers a study's power?
- Collecting more data.
- Studying a larger real effect.
- *Making the significance threshold stricter, from 0.05 to 0.01.
- Reducing the noise in the measurements.
>> A stricter threshold makes it harder for any result to count as significant, including real ones.

## 3
**Power by hand.** You measure a score with standard deviation $\sigma = 10$. You test whether a new method changes the mean, using $n$ people and a two-sided test at $\alpha = 0.05$. The true improvement is 4 points.

The average of $n$ people has standard error $\sigma / \sqrt{n}$. The test calls a result significant when the observed average difference passes $1.96$ standard errors.

**With $n = 25$.** Standard error $= 10/5 = 2$. The bar is $1.96 \times 2 = 3.92$ points. If the true gain is 4, the observed gain is centred on 4 with spread 2, so it passes 3.92 whenever it lands above $3.92$:

$$P(\text{significant}) \approx P\!\left(Z > \frac{3.92 - 4}{2}\right) = P(Z > -0.04) \approx 0.52.$$

Barely better than a coin flip, even though the effect is real.

**With $n = 100$.** Standard error $= 1$. The bar is $1.96$. Now $P(Z > (1.96 - 4)/1) = P(Z > -2.04) \approx 0.98$.

| $n$ | Standard error | Bar (points) | Power |
|---|---|---|---|
| 25 | 2 | 3.92 | about 0.52 |
| 100 | 1 | 1.96 | about 0.98 |

Quadrupling the sample halved the standard error, which moved power from 52% to 98%.

**Solving for $n$ directly.** For 80% power at $\alpha = 0.05$ you need the true effect $\delta$ to sit $1.96 + 0.84$ standard errors above zero, so

$$n = \left(\frac{(1.96 + 0.84)\,\sigma}{\delta}\right)^2 = \left(\frac{2.8 \times 10}{4}\right)^2 = 49.$$

Round up to 50. Notice that halving the effect you want to detect makes you need four times the data.

?? In the example, what happens to the standard error when $n$ goes from 25 to 100?
- It doubles.
- It stays the same.
- *It halves, from 2 to 1.
- It quadruples.
>> The standard error is $\sigma/\sqrt{n}$, and $\sqrt{100}$ is twice $\sqrt{25}$.

## 4
**Sizing an A/B test.** Conversion is 10% today and you want to detect a rise to 12%, with $\alpha = 0.05$ (two-sided) and 80% power. For two proportions a standard formula gives, per group,

$$n \approx \frac{(z_{1-\alpha/2} + z_{1-\beta})^2\,\big(p_1(1-p_1) + p_2(1-p_2)\big)}{(p_2 - p_1)^2} = \frac{2.80^2 \times 0.1956}{0.02^2} \approx 3{,}800.$$

That is about 3,800 users in each arm. A one-point lift (10% to 11%) needs roughly four times as many.

```python
from statsmodels.stats.power import NormalIndPower
from statsmodels.stats.proportion import proportion_effectsize

h = proportion_effectsize(0.12, 0.10)          # Cohen's h, about 0.064
n = NormalIndPower().solve_power(effect_size=h, alpha=0.05,
                                 power=0.80, ratio=1.0)
print(round(n))                                # close to 3,800 per group
```

**Check by simulation.** When the formula is awkward (skewed revenue, clustered users), simulate:

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(0)

def power_sim(n, p1=0.10, p2=0.12, trials=2000):
    hits = 0
    for _ in range(trials):
        a, b = rng.binomial(n, p1), rng.binomial(n, p2)
        table = np.array([a, n - a, b, n - b]).reshape(2, 2)
        hits += stats.chi2_contingency(table, correction=False)[1] < 0.05
    return hits / trials
```

**Trade-offs and habits.**

- **Minimum detectable effect**: fix your sample (traffic is finite) and ask what smallest effect you could reliably see. Decide this *before* the test.
- **Peeking**: checking the p-value every day and stopping when it dips below 0.05 inflates false positives well above 5%. Use a fixed horizon or a sequential method designed for repeated looks.
- **Many metrics**: testing 20 outcomes raises the chance of some false win ([[multiple-testing]]). Power for each one drops if you correct for it.
- **Variance reduction**: using a pre-experiment covariate to adjust the result (as in CUPED) cuts noise, so you can reach the same power with less data.
- **Baseline matters**: the formula above needs a believable $p_1$ and a believable effect. A guessed effect that is too optimistic gives a test that is quietly underpowered.

?? Why does simulating power sometimes beat using a formula?
- Simulation is always faster.
- Formulas are never correct.
- *Real data (skewed, clustered, repeated) may break the formula's assumptions, while a simulation can copy the real design.
- Simulation removes the need for a sample size.
>> A simulation lets you reproduce the true data-generating process and count how often the test succeeds.

## 5
**Underpowered science.** Button and colleagues (2013) argued that low power does two kinds of harm: real effects are missed, and the significant results that do appear are more likely to be false positives or overestimates. Ioannidis (2005) made the wider argument that when power is low and many hypotheses are tested, a large share of published positive findings can be false.

**Beyond "is it significant".** Gelman and Carlin (2014) proposed looking at two further risks when a study is noisy: the chance that a significant result has the wrong *sign* (Type S) and the factor by which it exaggerates the size of the effect (Type M). With low power, a result that scrapes past significance is, on average, too big, so a classical power number alone hides how misleading the estimate can be.

**AI evaluation.** Benchmarks are often treated as exact, but a test set of a few hundred questions has real sampling noise. Miller (2024) set out how to put error bars on evaluation scores, including using paired comparisons between two models on the same questions, which cut the noise. Differences of one or two points between models can then be well within chance, which means many leaderboard gaps are underpowered claims. Power thinking asks: how many test items would I need to tell these two models apart? See [[evals]] and [[benchmarks]].

**Where it is heading.** Sequential and "always-valid" methods let experimenters look at data as it arrives without losing error control, and Bayesian design asks for the expected information from a study rather than a fixed power.

Open: how to power evaluations of models that are non-deterministic, whose test sets leak into training data, and where the "effect" is a small shift in behaviour across many tasks.

?? According to Gelman and Carlin, what is a "Type M" error?
- Getting the mean wrong by rounding.
- Measuring the wrong variable.
- *Overstating the size of an effect, a risk that is large when a study is noisy and underpowered.
- Missing a real effect entirely.
>> With low power, the estimates that cross the significance line are on average exaggerated.

@@ permutation-test
say: A permutation test asks whether a difference could be luck by shuffling the group labels many times and counting how often chance alone produces a gap as big as the one you saw.
mixup: A permutation test does not assume the data follow a bell curve, but it is not assumption-free. It assumes the labels could have been swapped under the "no effect" story (exchangeability), which fails for things like time series or clustered data.
real: In the 1920s, at a tea party, a woman is said to have claimed she could tell whether milk or tea had been poured into the cup first. Ronald Fisher described the test he designed in his 1935 book The Design of Experiments: eight cups, four of each kind, in random order. There are 70 ways to choose which four cups had milk first, so someone guessing would get all eight right only 1 time in 70, about 1.4%.

## 1
Suppose a teacher claims that students who sat by the window scored higher in a test. You have two lists of scores. The window group has a higher average. Is that a real effect, or just luck of who happened to sit where?

Here is a way to find out without any formulas. Write every score on a card, shuffle all the cards together, and deal them into two piles of the same sizes as before. Work out the difference between the piles. Do it again. And again, a thousand times.

If the window seat did nothing, the real split is just one of the many equally likely ways to divide the cards. If your actual gap is bigger than almost all of the shuffled gaps, luck is a poor explanation. If gaps that big turn up often in the shuffles, luck explains it easily.

That is a **permutation test**: let the data show you what chance looks like.

?? In the card-shuffling story, what does a shuffle represent?
- The window seat really helping.
- *A world where the labels do not matter, so any split into piles is as likely as another.
- A mistake in the marking.
- The teacher changing the scores.
>> Shuffling destroys any link between label and score, which shows what differences pure chance makes.

## 2
A **permutation test** is a [[hypothesis-tests|significance test]] built in four steps:

1. Choose a **test statistic**: a number that measures the effect, such as the difference in group means.
2. Compute it on the real data.
3. Shuffle the labels, recompute, and repeat many times. This builds the **null distribution**: what the statistic looks like when the labels carry no information.
4. The **p-value** is the fraction of shuffles that give a statistic at least as extreme as the real one.

Textbook tests (the t-test, for example) look up the null distribution in a table, assuming a shape such as a bell curve. A permutation test *builds* it from your own data. That is why it needs fewer assumptions and works for strange statistics, like the difference of medians or an AUC, where no table exists.

**Where you meet it.** Checking whether one model's score on a test set could be luck, whether an A/B test difference is real, or whether a feature matters (permutation importance shuffles one column and watches the score drop).

**What it is not.** It is not a bootstrap. The [[bootstrap]] resamples *with* replacement to measure how uncertain an estimate is. A permutation test reshuffles labels *without* replacement to test a "no effect" claim.

**How to think about it.** Ask: if the labels were meaningless, how often would I see this? A permutation test answers that question by brute force, a [[monte-carlo|Monte Carlo]] estimate over relabellings. The idea of "relabel under the null" also powers [[cross-validation]]-style checks, where shuffled labels give a baseline score that any real model should beat.

?? What does a permutation test build from the data?
- A bell curve fitted by formula.
- *The distribution of the statistic when labels carry no information.
- A list of the best features.
- A set of confidence intervals for the median.
>> Shuffling labels many times shows what chance alone produces, with no formula needed.

## 3
**By hand with six numbers.** A new study method (group A) and the usual method (group B), three students each:

- A: 12, 15, 14 (mean 13.67)
- B: 9, 10, 11 (mean 10.00)

Observed difference in means: $13.67 - 10.00 = 3.67$.

**The null story**: the method does nothing, so which three of the six scores ended up in group A was just luck. The number of ways to pick three scores for group A from six is $\binom{6}{3} = 20$, all equally likely.

The six scores add up to 71. If group A has total $s_A$, then group B has $71 - s_A$ and the difference in means is $(2 s_A - 71)/3$. The real split has $s_A = 41$. So the question becomes: how many of the 20 splits give a total of 41 or more?

Only one: $\{12, 14, 15\}$, with total 41. (The next best, $\{11, 14, 15\}$, totals 40.)

- **One-sided p-value**: $1/20 = 0.05$.
- **Two-sided** (gap this large in either direction): the mirror case $\{9, 10, 11\}$ in group A gives total 30 and a difference of $-3.67$. So $2/20 = 0.10$.

**Two lessons.** First, with three per group you can never get a two-sided p-value below $2/20 = 0.10$. The smallest possible p-value is set by how many shuffles exist, which is why tiny samples cannot give strong evidence. Second, the answer needed no assumption about bell curves, only the labelling story.

?? In the example, why is the two-sided p-value 0.10 and not 0.05?
- Because group B has smaller numbers.
- *A gap as extreme in the opposite direction is also possible, which adds a second splitting out of 20.
- Because the sample is too large.
- Because the mean was rounded.
>> Both {12,14,15} in A and {9,10,11} in A give a gap of 3.67 in size, so 2 of 20 splits are this extreme.

## 4
With real data you cannot list every split, so you sample random shuffles.

```python
import numpy as np
rng = np.random.default_rng(0)

def perm_test(a, b, n_shuffles=10_000):
    a, b = np.asarray(a), np.asarray(b)
    observed = a.mean() - b.mean()
    pooled = np.concatenate([a, b])
    count = 0
    for _ in range(n_shuffles):
        rng.shuffle(pooled)
        diff = pooled[:len(a)].mean() - pooled[len(a):].mean()
        count += abs(diff) >= abs(observed)
    return (count + 1) / (n_shuffles + 1)          # never exactly zero
```

SciPy has this ready made: `scipy.stats.permutation_test`, which handles one-sample, paired and independent designs and lets you choose the statistic.

**Comparing two models on one test set.** Use a **paired** test. For each test example compute the difference in score between the two models. Under "no difference", the sign of each difference is arbitrary, so shuffle by randomly flipping signs and see how often the mean difference is as big as the real one. This respects the fact that both models saw the same questions.

**Numbers to remember.**

- **Resolution**: with $B$ shuffles, the Monte Carlo error on a p-value near $p$ is about $\sqrt{p(1-p)/B}$. For $p = 0.05$ and $B = 10{,}000$ that is about 0.002, fine for deciding at 0.05 but worth increasing if you need p near 0.001.
- **The +1**: add one to the count and the total so the p-value is never reported as exactly zero. The observed split is itself one of the possible arrangements.
- **Cost**: each shuffle costs one pass over the data. Vectorise: shuffle indices in bulk, or compute the statistic on a matrix of permuted labels.

**Failure modes.**

- **Not exchangeable**: time series, repeated measures on the same person and clustered data (many questions from one source) break the assumption. Shuffle whole clusters or blocks instead, not single rows.
- **Unequal spread**: if the groups differ in variance and sizes, a difference-of-means test can give misleading p-values even when means match. A studentised statistic (mean difference divided by its estimated standard error) behaves better.
- **Many tests**: shuffling many outcomes at once still needs correction ([[multiple-testing]]). A standard trick is to use the maximum statistic across outcomes in each shuffle.
- **Leaky shuffles**: shuffle labels, never features, and shuffle after any grouping that must be preserved.

?? When comparing two models on the same test set, why use a paired permutation test?
- It makes the p-value smaller.
- It needs no data.
- *Both models answered the same questions, so the per-question differences are the right unit to flip.
- It removes the need for random numbers.
>> Pairing keeps the question difficulty constant and tests only the model difference.

## 5
**Origins.** Fisher (1935) used the tea-tasting experiment to explain why randomisation itself justifies a test: the randomised labelling supplies the null distribution. Pitman (1937) developed the idea for comparing means, and for decades the method was held back by computing cost. Cheap simulation made it routine.

**P-values should not be zero.** Phipson and Smyth (2010) pointed out that when random shuffles are used, reporting a p-value of exactly 0 is wrong, since the real labelling is one of the possible permutations. They gave exact corrections, which is the reason for the "+1" in practice.

**Large samples and unequal groups.** Chung and Romano (2013) studied when permutation tests keep their error rate when the groups do *not* have the same distribution under the null (only the same mean, say) and showed that a studentised statistic restores the right behaviour in large samples. So the "assumption-light" claim holds for a well chosen statistic, not for any statistic.

**In language-model and NLP evaluation.** Dror and colleagues (2018) surveyed how significance was handled in NLP papers and argued for choosing tests that match the data, with permutation and bootstrap tests as options when normality is doubtful. The same idea applies to [[evals]]: with a few hundred examples, a paired permutation test is a cheap way to ask whether one model's lead survives.

**Where it is heading.** Permutation ideas drive modern conditional randomisation tests used to ask which features matter in black-box models, and conformal methods rest on a related exchangeability argument.

Open: valid permutation tests when data are dependent, such as long documents or benchmark questions that are near duplicates, and for the many non-deterministic runs of one model.

?? What did Phipson and Smyth (2010) say about reporting p-values from random permutations?
- They should always be rounded to 0.05.
- *They should never be exactly zero, because the observed labelling is itself one possible permutation.
- They should be doubled.
- They are always exact.
>> Sampled permutations estimate a probability that must include the real arrangement, so the minimum is one over the number of shuffles plus one.

@@ group-tests
say: Chi-squared and ANOVA tests ask whether differences between several categories or groups are larger than chance would produce.
mixup: A significant chi-squared or ANOVA result says that at least some groups differ, not which ones, and not that the difference is big or matters. With a huge sample even tiny gaps are "significant".
real: In 1973 the University of California, Berkeley, looked as though it admitted a higher share of men than women to graduate school: roughly 44% of male applicants against 35% of female applicants. Bickel, Hammel and O'Connell (1975) broke the numbers down by department and found the gap had gone: women tended to apply to departments that were harder to get into. The case is a standard warning that a group test on pooled counts can mislead, which matters for fairness audits.

## 1
You run a café and want to know whether people at different tables order different drinks. Counting alone cannot settle it. Of 100 people at the window tables, 30 ordered tea; of 100 at the back tables, 40 did. Is that a real difference, or the sort of wobble you would see anyway?

A neat way to decide: first work out what you would *expect* to see if tables made no difference. Then measure how far the real counts are from that expectation, and ask how often chance alone would stray that far.

Tests for counts and groups all follow this pattern. **Chi-squared** compares counts in categories with the counts you would expect. **ANOVA** compares the averages of several groups with the spread inside each group. If the groups are further apart than the usual wobble, you have grounds to say they differ.

?? Why work out the "expected" counts first?
- To make the real counts look larger.
- *Because the test measures how far the real counts are from what no-difference would give.
- To remove people from the survey.
- Because expected counts are always the true ones.
>> The size of the gap from the no-difference expectation is what the test judges against chance.

## 2
Two tests cover most questions about groups.

**Chi-squared test** ($\chi^2$): the data are *counts* in categories, such as clicks versus no clicks for two page designs. It measures how far observed counts $O$ are from the expected counts $E$ if the groups were really alike:

$$\chi^2 = \sum \frac{(O - E)^2}{E}.$$

**ANOVA** (analysis of variance): the data are *numbers* in three or more groups, such as response times for three model versions. It compares the variation *between* group averages with the variation *within* groups, and gives an $F$ statistic:

$$F = \frac{\text{variation between groups}}{\text{variation within groups}}.$$

If $F$ is near 1, the groups differ no more than their own scatter. A large $F$ says the averages are further apart than that.

Both are [[hypothesis-tests|significance tests]]: they give a p-value, the chance of a result this extreme if there were no real differences.

**Where you meet them.** Click-through comparisons in [[ab-test|A/B tests]], checking whether a model's error rate differs across groups in a fairness audit ([[fairness]]), and comparing several models across several runs ([[metrics]]).

**What they are not.** They do not say *which* group differs (follow up with a pairwise test that corrects for many comparisons), and the p-value is not the effect size. Always report both.

**How to think about it.** Both tests ask one question: "is the pattern bigger than noise?" The chi-squared test adds up how surprising each cell's count is; ANOVA uses a signal-to-noise ratio. They join up with [[power]] (do you have enough data to see a real gap?), with [[multiple-testing]] (checking many pairs inflates false alarms) and with [[correlation]] (a chi-squared test is a way to ask whether two categories are related).

?? A chi-squared test on a click table gives a small p-value. What have you learned?
- Which design is better.
- That the effect is large.
- *The click rates are unlikely to be equal if there were no real difference.
- That the sample is too small.
>> A small p-value says the pattern is unlikely under "no difference", not how big or useful the gap is.

## 3
**Chi-squared by hand.** Two page designs, 200 visitors each:

| | Clicked | Did not click | Total |
|---|---|---|---|
| Design A | 30 | 170 | 200 |
| Design B | 50 | 150 | 200 |
| Total | 80 | 320 | 400 |

If the design made no difference, the click rate would be the overall $80/400 = 20\%$ for both. So each design should have $0.20 \times 200 = 40$ clicks and 160 non-clicks.

| Cell | Observed | Expected | $(O-E)^2/E$ |
|---|---|---|---|
| A clicked | 30 | 40 | 100/40 = 2.5 |
| A not | 170 | 160 | 100/160 = 0.625 |
| B clicked | 50 | 40 | 100/40 = 2.5 |
| B not | 150 | 160 | 100/160 = 0.625 |

$\chi^2 = 2.5 + 0.625 + 2.5 + 0.625 = 6.25$.

For a 2×2 table there is $(2-1)(2-1) = 1$ degree of freedom. The 5% cut-off is 3.84, and 6.25 is above it, so the p-value is below 0.05. It is about 0.012.

**ANOVA by hand.** Three groups of three scores:

- A: 4, 5, 6 (mean 5)
- B: 6, 7, 8 (mean 7)
- C: 8, 9, 10 (mean 9)

The overall mean is 7.

- **Between groups**: $SS_B = 3(5-7)^2 + 3(7-7)^2 + 3(9-7)^2 = 12 + 0 + 12 = 24$, with $3 - 1 = 2$ degrees of freedom, so the mean square is $24/2 = 12$.
- **Within groups**: each group has deviations of $\pm 1$ and $0$, so each contributes $1 + 0 + 1 = 2$. Total $SS_W = 6$, with $9 - 3 = 6$ degrees of freedom, so the mean square is $6/6 = 1$.

$F = 12/1 = 12$. With (2, 6) degrees of freedom the 5% cut-off is about 5.14, so this is significant (p about 0.008).

?? In the click example, why is each design's expected number of clicks 40?
- Because 40 is half of 80.
- Because 40 people always click.
- *If design made no difference, both would share the overall 20% click rate, and 20% of 200 is 40.
- Because 40 is the observed count for design A.
>> Expected counts come from the shared overall rate under the "no difference" assumption.

## 4
```python
import numpy as np
from scipy import stats

table = np.array([30, 170, 50, 150]).reshape(2, 2)
chi2, p, dof, expected = stats.chi2_contingency(table, correction=False)
print(chi2, p)             # 6.25, about 0.0124

# Effect size: Cramer's V = sqrt(chi2 / (N * (min(rows, cols) - 1)))
v = np.sqrt(chi2 / (table.sum() * (min(table.shape) - 1)))   # 0.125

a, b, c = [4, 5, 6], [6, 7, 8], [8, 9, 10]
F, p = stats.f_oneway(a, b, c)         # F = 12.0, p about 0.008
# Which pairs differ? Tukey's honest significant difference
print(stats.tukey_hsd(a, b, c))
```

Note `correction=False`: by default SciPy applies a continuity correction to 2×2 tables, which gives a slightly smaller $\chi^2$ than the hand calculation.

**Effect sizes.** Cramér's V here is $\sqrt{6.25/400} = 0.125$, a small association even though p is under 0.05. For ANOVA, $\eta^2 = SS_B / SS_{total} = 24/30 = 0.8$, the share of all variation explained by group.

**Assumptions to check.**

| Test | Needs | If it fails |
|---|---|---|
| Chi-squared | Independent observations; expected counts mostly at least 5 | Fisher's exact test, or combine categories |
| ANOVA | Independent groups; roughly equal spread; roughly normal residuals | Welch's ANOVA, or Kruskal-Wallis (ranks) |
| Both | One observation per person | Model the repeats (mixed models) |

**Practical habits.**

- **Follow up**: a significant omnibus test needs pairwise comparisons with a correction (Tukey, Bonferroni, or false discovery rate control) ([[multiple-testing]]).
- **Large N**: with millions of rows, a trivial gap gives $p < 0.001$. Look at the effect size and a [[confidence-intervals|confidence interval]] for the difference.
- **Fairness audits**: compare rates per group, but also slice by relevant factors. Pooled tables can hide, or invent, gaps (Simpson's paradox).
- **Check the design**: if the same user appears in both arms, the independence assumption fails and the p-value is too small.

?? Cramér's V is 0.125 while p is about 0.012. What does that tell you?
- The test was wrong.
- The effect is large.
- *The difference is statistically detectable but the association is small.
- The sample was tiny.
>> A p-value reflects sample size as well as effect, so check the effect size.

## 5
**Origins.** Karl Pearson introduced the chi-squared test in 1900 to ask whether observed counts fit a theoretical distribution. R. A. Fisher built ANOVA at the Rothamsted agricultural station in the 1920s to separate the effects of fertiliser, soil and weather in field trials.

**Pooled counts can mislead.** Bickel and colleagues (1975) showed that Berkeley's apparent gap vanished once applicants were split by department: aggregated data can show a gap that the individual departments do not. Any automated fairness check that compares only overall rates inherits this risk, which is why audits report subgroup rates and the factors that explain them ([[fairness-definitions]]).

**Many comparisons.** Benjamini and Hochberg (1995) proposed controlling the *false discovery rate*, the expected share of false positives among the findings you report, instead of the chance of any false positive. It became the usual way to handle hundreds of group comparisons, including slices in a fairness audit.

**Subgroup audits at scale.** Kearns and colleagues (2018) showed that a model can look fair on each protected group one at a time and still be unfair to intersections of groups ("fairness gerrymandering"), and gave algorithms to audit rich families of subgroups. Testing every possible subgroup with a plain chi-squared test would give many false alarms, so the statistics have to account for the search.

**Where it is heading.** Fairness and evaluation audits increasingly need tests that stay valid when the slices are chosen after looking at the data, and tests that are reliable for small subgroups where expected counts are low.

Open: how to combine many group-wise tests into one honest verdict, and how to separate a real gap in a model from a gap in the data it was measured on ([[data-bias]]).

?? What did Bickel and colleagues (1975) find about Berkeley admissions?
- Women were rejected more in every department.
- *The overall gap went away when applicants were split by department.
- The test was not statistically significant.
- Men did not apply.
>> Women applied more to harder departments, so pooled counts exaggerated a gap that the departments did not show.

@@ information-gain
say: Information gain is how much a question reduces your uncertainty about the answer, measured as the drop in entropy, and decision trees pick each split by it.
mixup: The best question is not the one that sounds most relevant but the one that cuts the uncertainty most, on average. A feature that splits the data into many tiny groups can score highly and still be useless.
real: J. Ross Quinlan's ID3 algorithm (1986) built decision trees by choosing, at each step, the feature with the highest information gain. It was one of the first widely used ways to learn a tree from examples, and his later C4.5 (1993) refined it. The same idea sits at the heart of tree learners today.

## 1
Think of the game Twenty Questions. You are thinking of an animal. A bad first question is "Is it a hippopotamus?" Most of the time the answer is no, and you have learned almost nothing. A good first question is "Does it live on land?" Either answer removes about half the possibilities.

A good question is one whose answer *surprises* you, on average, because it tells you a lot. A bad question has an answer you could nearly guess in advance.

**Information gain** puts a number on this. It is the amount of uncertainty a question removes. Before the question you are unsure. After it you are less unsure. The difference is the gain.

A decision tree plays Twenty Questions with a table of data. At every step it asks the question with the biggest gain.

?? In Twenty Questions, why is "Does it live on land?" a better first question than "Is it a hippopotamus?"
- It is shorter.
- *Either answer removes a large share of the possibilities, so it reduces uncertainty more.
- It always gets a yes.
- Hippos are rare.
>> A good question splits the possibilities so that either answer teaches you a lot.

## 2
**Entropy** measures uncertainty. For a set where a fraction $p_i$ belongs to class $i$,

$$H = -\sum_i p_i \log_2 p_i,$$

measured in [[bits]]. A 50/50 mix has $H = 1$ bit (a fair coin). A set where everything is the same class has $H = 0$: no uncertainty at all. It is the average of the [[surprise]] of each outcome ([[information]]).

**Information gain** of a question that splits a set $S$ into parts $S_1, S_2, \dots$:

$$\text{IG} = H(S) - \sum_k \frac{|S_k|}{|S|}\, H(S_k).$$

That is the entropy before, minus the *average* entropy after, weighting each part by its share of the data.

**Where you meet it.** Every time a [[trees|decision tree]] chooses where to split, and in the tree-based models built from them ([[random-forests]], [[boosting]]). It is also used to pick informative features ([[feature-selection]]).

**What it is not.** It is not accuracy. A split can have high gain even when neither side is purely one class, as long as it makes both sides more predictable. And it is not causation: the feature predicts the label, it does not need to cause it.

**How to think about it.** Information gain is the same quantity as [[information|mutual information]] between the feature and the label: how much knowing one tells you about the other. It ties back to [[surprise]] (entropy is average surprise) and forward to [[trees]] (the greedy rule for growing them) and to [[kl-divergence]], since gain equals the divergence between the joint distribution and one in which the feature and the label are independent.

?? An entropy of 0 means what?
- The set is perfectly evenly mixed.
- The set is empty.
- *Everything in the set belongs to one class, so there is no uncertainty.
- The data contain errors.
>> With a single class, the next label is certain, so there is no surprise.

## 3
**Choosing between two questions, by hand.** Ten emails, five spam and five not. The starting entropy is

$$H = -(0.5\log_2 0.5 + 0.5 \log_2 0.5) = 1 \text{ bit.}$$

**Question A: does it contain "free"?**

- Yes: 4 emails, all spam. $H = 0$.
- No: 6 emails, 1 spam and 5 not. $H = -\tfrac16\log_2\tfrac16 - \tfrac56\log_2\tfrac56 = 0.431 + 0.219 = 0.650$.

Weighted average after: $\tfrac{4}{10}(0) + \tfrac{6}{10}(0.650) = 0.390$.

$$\text{IG}_A = 1 - 0.390 = 0.610 \text{ bits.}$$

**Question B: does it have an attachment?**

- Yes: 5 emails, 3 spam and 2 not. $H = -0.6\log_2 0.6 - 0.4\log_2 0.4 = 0.442 + 0.529 = 0.971$.
- No: 5 emails, 2 spam and 3 not. $H = 0.971$.

Weighted average after: $0.5(0.971) + 0.5(0.971) = 0.971$.

$$\text{IG}_B = 1 - 0.971 = 0.029 \text{ bits.}$$

| Question | Entropy after | Gain |
|---|---|---|
| "free" | 0.390 | 0.610 |
| Attachment | 0.971 | 0.029 |

The tree asks about "free" first. The attachment question hardly helps: knowing it leaves you almost as unsure as before.

**Then repeat.** The "no" branch (1 spam, 5 not) is still mixed, so the tree searches again within just those six emails.

?? Why is the information gain of the attachment question so small?
- Because attachments are rare.
- *Both answers leave the emails almost as mixed (60/40 or 40/60) as before.
- Because the weights are wrong.
- Because the entropy was zero.
>> Each branch still has entropy 0.971 bits, barely lower than the starting 1 bit.

## 4
```python
import numpy as np

def entropy(y):
    _, counts = np.unique(y, return_counts=True)
    p = counts / counts.sum()
    return -(p * np.log2(p)).sum()

def info_gain(y, mask):
    """Gain from splitting labels y by a boolean mask."""
    left, right = y[mask], y[~mask]
    w = len(left) / len(y)
    return entropy(y) - w * entropy(left) - (1 - w) * entropy(right)

def best_threshold(x, y):
    xs = np.unique(x)
    cuts = (xs[:-1] + xs[1:]) / 2          # midpoints between values
    gains = [info_gain(y, x <= c) for c in cuts]
    return cuts[int(np.argmax(gains))], max(gains)
```

**In libraries.** scikit-learn's `DecisionTreeClassifier(criterion="entropy")` uses information gain; its default, `"gini"`, uses a close cousin, Gini impurity $1 - \sum p_i^2$ (0.5 for a 50/50 mix). The two usually pick the same splits. `mutual_info_classif` scores features by estimated mutual information with the label.

**Boosted trees.** Gradient-boosted libraries such as XGBoost and LightGBM do not use entropy directly. They score each split by the reduction in a loss, computed from gradients. It is the same idea (pick the split that improves things most) with a different yardstick.

**Trade-offs and failure modes.**

- **High-cardinality bias**: a feature with a unique value per row (an ID) splits the data into pure single-row groups and gets the maximum possible gain, yet generalises to nothing. C4.5 divides by the *split information* (the entropy of the split sizes), giving the **gain ratio**.
- **Greedy**: the tree picks the best split now, not the best tree. Two features that are useless alone but informative together (an XOR pattern) can be missed.
- **Continuous features**: try cut points midway between sorted values, as above. Sorting costs $O(n \log n)$ per feature per node; histogram methods bin values to speed this up.
- **Overfitting**: gain on training data is always non-negative, so a tree keeps splitting. Limit depth, require a minimum gain or minimum samples per leaf, or prune ([[overfitting]]).
- **Estimates from few samples**: entropy is biased low for small counts, so deep nodes with a handful of examples give unreliable gains.

?? Why does a unique ID column get a very high information gain?
- IDs carry real meaning.
- *Splitting on it gives pure single-row groups, which drives the entropy after to zero without learning anything general.
- IDs are always numeric.
- The tree ignores them.
>> A split into single-row groups has zero entropy after, which is the maximum gain, but it will not transfer to new data.

## 5
**The lineage.** Shannon (1948) defined entropy. Lindley (1956) turned it into a rule for designing experiments: choose the experiment with the greatest *expected* information gain about the quantity of interest. Quinlan (1986) brought the idea into machine learning with ID3, and Breiman and colleagues (1984) developed CART using Gini impurity.

**Active learning.** Instead of labelling data at random, ask for the label that tells the model most. Houlsby and colleagues (2011) proposed BALD, which picks the examples where the model's own uncertainty about its parameters would shrink most, scoring them by the mutual information between the prediction and the parameters. It separates examples that are noisy (labels disagree whatever you do) from those where the model simply has not learned yet ([[uncertainty]]).

**Agents that ask.** An assistant that must find out what a user wants, or a diagnosis system choosing the next test, faces Twenty Questions again. The same rule applies: choose the question whose answer is expected to cut uncertainty most, balanced against its cost and how annoying it is ([[value-of-information]], [[bandits]]). In practice, estimating the probabilities needed is hard for open-ended language, where possible answers are not a short list.

**Related ideas.** Information gain also drives the reasoning behind the information bottleneck view of learning (Tishby and colleagues, 2000), which asks representations to keep information about the label and drop the rest. Its use as an explanation of deep network training is debated.

Open: computing expected information gain when the model is a large language model and the hypotheses are free text; avoiding the greedy trap in tree building; and deciding when "most informative" is the wrong objective, for instance when questions have very different costs or when the aim is to act, not to know.

?? What did Lindley (1956) propose?
- A faster way to sort data.
- A rule for building neural networks.
- *Choosing the experiment with the greatest expected information gain.
- A way to remove noise from labels.
>> He framed experimental design as maximising the expected reduction in uncertainty.

@@ sigmoid
say: The sigmoid is an S-shaped curve that squashes any number, however large or small, into the range 0 to 1, so the result can be read as a probability or a gate.
mixup: The sigmoid does not make a number "more probable" by itself. It only maps a score to between 0 and 1. The result is a trustworthy probability only if the model that produced the score was trained to be calibrated.
real: The curve was first used in 1838 by the Belgian mathematician Pierre-Francois Verhulst, who proposed it as a model for how a population grows when food and space run out: slow at first, then fast, then levelling off. He later called it the logistic curve, and that name stuck, which is why logistic regression is named as it is.

## 1
Think of a dimmer switch that is slightly odd. Turn it a little from "off" and the light barely changes. Turn it more and the light brightens quickly. Turn it a lot more and the light cannot get any brighter, because it is already at full.

Plot the brightness against how far you turned the knob and you get an S: flat at the bottom, steep in the middle, flat at the top. Whatever the knob does, the brightness stays between 0 (off) and 1 (full).

That curve is the **sigmoid**. It takes any number, from minus a billion to plus a billion, and squeezes it into the range 0 to 1. A very negative score becomes nearly 0, zero becomes exactly one half, and a very positive score becomes nearly 1.

?? What does the sigmoid do to a very large positive number?
- Makes it negative.
- Leaves it unchanged.
- *Turns it into a number very close to 1.
- Turns it into exactly 0.5.
>> The top of the S is flat and approaches 1 without passing it.

## 2
The **sigmoid** (or logistic function) is

$$\sigma(x) = \frac{1}{1 + e^{-x}}.$$

It is built from the exponential ([[exp-log]]). For a large positive $x$, $e^{-x}$ is tiny, so $\sigma(x) \approx 1$. For a large negative $x$, $e^{-x}$ is huge, so $\sigma(x) \approx 0$. At $x = 0$, $e^{0} = 1$ and $\sigma = \tfrac12$.

**Why it matters.** Models often produce a raw score that can be any number, called a **logit**. The sigmoid turns that score into something you can treat as a probability. It does the same job for gates: a neuron that must decide "how much of this signal to let through" outputs a number between 0 (nothing) and 1 (everything).

**Where you meet it.**

- A spam filter's score becomes "probability of spam" ([[logistic|logistic regression]]).
- Credit models turn a score into a chance of default.
- The gates inside an [[lstm]] decide what to remember and forget.
- The last layer of a classifier that answers yes or no.

**What it is not.** It is not [[softmax]], which handles many classes at once and makes the outputs add to 1. They are close relatives: softmax over two classes reduces to a sigmoid of the *difference* of the two scores.

**How to think about it.** The sigmoid is a smooth switch: flat on each side, a steep ramp in the middle. It connects back to [[exp-log]] (it is the exponential, normalised) and forward to [[logistic]] (where it turns a straight-line score into a probability). It is also the inverse of the *log-odds*: if $p = \sigma(x)$ then $x = \ln\frac{p}{1-p}$, so a score is simply the log of the odds.

?? How is the sigmoid related to softmax?
- They are unrelated.
- *Softmax over two classes is a sigmoid of the difference between the two scores.
- Softmax is a sigmoid with no exponential.
- Sigmoid works only on lists.
>> With two classes, the softmax probability of the first is $1/(1+e^{-(z_1 - z_2)})$.

## 3
**Values by hand.** Using $e^{-x}$:

| $x$ | $e^{-x}$ | $\sigma(x)$ |
|---|---|---|
| -5 | 148.4 | 1/149.4 = 0.0067 |
| -2 | 7.389 | 1/8.389 = 0.119 |
| 0 | 1 | 1/2 = 0.5 |
| 2 | 0.1353 | 1/1.1353 = 0.881 |
| 5 | 0.00674 | 1/1.00674 = 0.993 |

Notice the symmetry: $\sigma(-x) = 1 - \sigma(x)$. So $0.119 + 0.881 = 1$.

**Reading a score as odds.** Suppose a model gives a spam score of $x = \ln 4 \approx 1.386$. Then $e^{-x} = 1/4$, and

$$\sigma(x) = \frac{1}{1 + 0.25} = 0.8.$$

A probability of 0.8 is odds of 4 to 1, and the score is the log of those odds. Every extra $\ln 2 \approx 0.69$ doubles the odds.

**The slope.** The sigmoid has a neat derivative, $\sigma'(x) = \sigma(x)\,(1 - \sigma(x))$.

- At $x = 0$: $0.5 \times 0.5 = 0.25$ (the steepest point).
- At $x = 2$: $0.881 \times 0.119 = 0.105$.
- At $x = 5$: $0.993 \times 0.0067 \approx 0.0066$.

The curve goes nearly flat when the score is large either way. A flat curve means a tiny slope, which matters for learning ([[derivative]]).

?? A model's score for an email is $x = 0$. What probability of spam does the sigmoid give?
- 0
- 1
- *0.5
- It cannot be computed.
>> $e^{0} = 1$, so $\sigma(0) = 1/(1+1) = 0.5$.

## 4
```python
import numpy as np

def sigmoid(x):
    # numerically stable: never exponentiate a large positive number
    out = np.empty_like(x, dtype=float)
    pos = x >= 0
    out[pos] = 1 / (1 + np.exp(-x[pos]))
    e = np.exp(x[~pos])
    out[~pos] = e / (1 + e)
    return out

def bce_with_logits(z, y):
    # binary cross-entropy computed from the raw score, safely
    return np.maximum(z, 0) - z * y + np.log1p(np.exp(-np.abs(z)))
```

**Habits.**

- **Do not compute `log(sigmoid(z))` naively.** For very negative $z$ the sigmoid underflows to 0 and the log gives minus infinity. Frameworks provide `BCEWithLogitsLoss` in PyTorch and `from_logits=True` in Keras, which fuse the two steps stably.
- **Logits, not probabilities, in the loss.** Train on raw scores. Apply the sigmoid only when you need a probability to report.

**Vanishing gradients.** The slope never exceeds 0.25. In a deep stack of sigmoid layers, backpropagation multiplies many such factors, and the signal shrinks towards zero ([[backprop]]). That is a main reason hidden layers moved to other functions.

| Function | Range | Notes |
|---|---|---|
| Sigmoid | 0 to 1 | Good for probabilities and gates; not zero-centred; saturates |
| tanh | -1 to 1 | A rescaled sigmoid, $\tanh x = 2\sigma(2x) - 1$; zero-centred |
| ReLU | 0 to infinity | Slope 1 for positive inputs; cheap; can "die" |
| SiLU ($x\,\sigma(x)$) | about -0.28 to infinity | Smooth, gated by a sigmoid; common in large models |

**Calibration.** A sigmoid output can be overconfident. Check with a reliability diagram and, if needed, fit a one-parameter temperature or Platt scaling to the scores on held-out data ([[calibration]]).

**Multi-label versus multi-class.** If an item can have several labels at once (a film that is both "comedy" and "romance"), use one sigmoid per label. If exactly one label applies, use softmax ([[multilabel]], [[multiclass]]).

?? Why does a deep stack of sigmoid layers train slowly?
- The sigmoid is too large.
- *Its slope is at most 0.25, so repeated multiplication in backpropagation shrinks the learning signal.
- It cannot be differentiated.
- It outputs negative numbers.
>> Each layer scales the gradient by at most 0.25, and very large or small scores make it much smaller.

## 5
**Origins.** Verhulst (1838) introduced the logistic curve for population growth. It entered neural networks as a smooth stand-in for the on/off neuron, because a smooth curve has a slope and can be trained by gradient descent. Hochreiter and Schmidhuber (1997) used sigmoid gates to control memory in the LSTM.

**Why it fell out of hidden layers.** Glorot and Bengio (2010) studied why deep networks were hard to train and found that sigmoid hidden units, started from random weights, tend to push the top hidden layer into saturation, where the slope is nearly zero, which slows learning. They recommended alternatives and better initialisation ([[initialisation]]).

**The comeback, in smoother form.** The sigmoid did not vanish: it became a *gate*. Shazeer (2020) showed that feed-forward layers in transformers improve when one branch is multiplied by a gate made from another, including a variant where the gate is Swish, i.e. $x\,\sigma(x)$ (SwiGLU). This form is now common in open language models, such as the LLaMA family ([[ffn]]). The sigmoid is also used in losses: Zhai and colleagues (2023) trained image-text models (SigLIP) with a sigmoid loss on each image-text pair independently, rather than softmax across a batch, which made large batches simpler. Ramapuram and colleagues (2024) analysed replacing the softmax in attention with a sigmoid and gave conditions under which it matches softmax attention ([[attention]]).

**Open questions.**

- Why do gated, smooth activations help so reliably? Explanations so far are partial.
- Can sigmoid attention scale, given that softmax's built-in competition between tokens is lost?
- How to get well-calibrated probabilities from large models whose raw scores are trained for fluency, not for calibration ([[calibration]]).

?? How is the sigmoid commonly used inside modern language models?
- As the activation in every hidden layer.
- *As part of smooth gating functions such as SwiGLU, where a sigmoid-shaped term decides how much signal passes.
- It has been abandoned entirely.
- To tokenise text.
>> Shazeer (2020) showed that gated feed-forward layers built from Swish, which includes a sigmoid, work better.

@@ hessian
say: Curvature, described by second derivatives, tells you how the slope itself changes, which gives the shape of the valley you are descending.
mixup: A small gradient does not mean you are at the bottom. You may be on a flat plateau, or at a saddle, where the ground curves up in one direction and down in another. Only curvature can tell these apart.
real: The matrix of second derivatives is called the Hessian after the German mathematician Ludwig Otto Hesse, who studied it in the early 1840s in work on curves. Almost two centuries later it is used to study how stable the training of neural networks is. Cohen and colleagues (2021) found that during full-batch gradient descent the sharpest curvature of the loss tends to rise until it hovers around a value set by the learning rate.

## 1
Walk down a hillside in thick fog. Your feet tell you the slope: which way is down, and how steeply. That is the **gradient**.

But the slope does not tell you everything. If the slope is steep and then suddenly flattens, you are near the bottom of a bowl. If the slope stays steady, the hill goes on. If you are on a ridge, with the ground curving down on both sides, the very same slope would be a different story.

What you are sensing is how the slope *itself changes* as you step. That is **curvature**: the bend of the ground. Sharp bowls bend quickly. Wide shallow valleys bend slowly.

Knowing the bend helps you choose your steps. In a sharp bowl, take small steps or you will overshoot to the other side. In a gentle valley, you can stride.

?? What does curvature tell you that the slope alone cannot?
- Which direction is north.
- *How quickly the slope itself changes, so whether the ground is a bowl, a ridge or a plateau.
- How tall you are.
- How many steps you have taken.
>> The slope gives direction and steepness; the curvature says how that steepness is changing.

## 2
For a function of one variable, curvature is the **second derivative**: the derivative of the derivative ([[derivative]]). If $f''(x) > 0$ the curve bends upwards, like a bowl. If $f''(x) < 0$ it bends downwards, like a hill.

With many dials ([[partial-derivative|partial derivatives]]) there is a second derivative for every pair of dials. Together they form a matrix, the **Hessian** $H$:

$$H_{ij} = \frac{\partial^2 f}{\partial \theta_i \,\partial \theta_j}.$$

Entry $H_{ij}$ says how the slope along dial $i$ changes as you move dial $j$. The matrix is symmetric.

Its **eigenvalues** (see [[eigen]]) are the curvatures along the principal directions:

- all positive: a bowl, so a minimum;
- all negative: a peak;
- mixed signs: a **saddle**, uphill one way and downhill another;
- some near zero: flat directions.

**Where you meet it.** Second-order optimisers ([[newton]]), studies of how stable training is, and checks of whether a minimum is sharp or flat.

**What it is not.** It is not the [[gradient]] (first derivatives, one number per dial) and not the [[jacobian]] (first derivatives of a vector-valued function). The Hessian is the Jacobian of the gradient.

**How to think about it.** Picture the loss as a landscape: the gradient says where is downhill, the Hessian says what shape the ground has around you. A ratio between the largest and smallest curvature (the condition number) describes how stretched the valley is. It links back to [[partial-derivative]] and forward to [[newton]] and [[loss-landscape]].

?? What does a Hessian with both positive and negative eigenvalues describe?
- A perfect bowl.
- *A saddle: curving up in some directions and down in others.
- A flat plateau.
- A peak.
>> Mixed signs mean the point is a minimum along some directions and a maximum along others.

## 3
**A narrow valley.** Take $f(x, y) = x^2 + 10y^2$. The slope in each direction:

$$\nabla f = (2x,\; 20y).$$

The second derivatives: $f_{xx} = 2$, $f_{yy} = 20$, $f_{xy} = 0$. So

$$H = \begin{pmatrix} 2 & 0 \\ 0 & 20 \end{pmatrix}.$$

Both curvatures are positive: a bowl. But it is 10 times sharper along $y$ than along $x$, a narrow valley.

**What that does to gradient descent.** Start at $(1, 1)$ with learning rate $\eta$. Each step multiplies $x$ by $(1 - 2\eta)$ and $y$ by $(1 - 20\eta)$.

- $\eta = 0.05$: $y$ is multiplied by $1 - 1 = 0$, so it lands on 0 straight away. But $x$ is multiplied by $0.9$ each step, so it creeps: after 10 steps $x \approx 0.35$.
- $\eta = 0.11$: $y$ is multiplied by $1 - 2.2 = -1.2$. It overshoots further each time, and the process diverges.

The limit is $\eta < 2/\lambda_{\max} = 2/20 = 0.1$. The sharpest direction sets the largest safe step, and then the gentle direction crawls.

**A saddle.** Take $f(x, y) = x^2 y$. Then $f_{xx} = 2y$, $f_{xy} = 2x$, $f_{yy} = 0$. At $(1, 1)$:

$$H = \begin{pmatrix} 2 & 2 \\ 2 & 0 \end{pmatrix}, \quad \det H = -4 < 0.$$

A negative determinant means eigenvalues of opposite signs ([[determinant]]): a saddle.

?? In $f = x^2 + 10y^2$, why must the learning rate stay below 0.1?
- Because 0.1 is the minimum of the function.
- *The sharpest curvature is 20, and gradient descent overshoots and diverges once $\eta > 2/20$.
- Because $x$ changes too fast.
- Because the Hessian is zero.
>> Each step multiplies $y$ by $1 - 20\eta$, which has size above 1 once $\eta > 0.1$.

## 4
```python
import torch
from torch.autograd.functional import hessian

def f(w):                      # w is a 2-vector
    return w[0]**2 + 10 * w[1]**2

H = hessian(f, torch.tensor([1.0, 1.0]))
print(H)                       # diagonal matrix with 2 and 20
print(torch.linalg.eigvalsh(H))
```

**Why you rarely build $H$.** For $n$ parameters the Hessian has $n^2$ entries. A model with a million parameters would need $10^{12}$ numbers, about 4 TB at 4 bytes each, and billions of parameters are far out of reach.

**Hessian-vector products instead.** You can compute $Hv$ for any vector $v$ without forming $H$, at about the cost of two backward passes:

```python
def hvp(loss, params, v):
    grads = torch.autograd.grad(loss, params, create_graph=True)
    dot = sum((g * vi).sum() for g, vi in zip(grads, v))
    return torch.autograd.grad(dot, params)
```

With this, **power iteration** (repeat $v \leftarrow Hv / \|Hv\|$) finds the largest eigenvalue. **Lanczos** methods estimate the whole spectrum. The PyHessian tool (Yao and colleagues, 2020) packages these for neural networks.

**Cheaper stand-ins.**

| Approximation | What it keeps | Used in |
|---|---|---|
| Diagonal of $H$ | Curvature per dial, ignoring interactions | Pruning scores, some optimisers |
| Gauss-Newton | $J^\top J$, positive semidefinite | Least-squares fitting |
| Fisher information | Expected outer product of gradients | Natural gradient, K-FAC |
| Block or Kronecker-structured | Curvature within each layer | Shampoo, K-FAC |

**Reading the numbers.** A large top eigenvalue means a sharp direction and a small safe step size. A huge condition number $\lambda_{\max}/\lambda_{\min}$ means slow progress along the gentle directions. Negative eigenvalues mean the point is not a minimum, and a curvature-aware method must not blindly step towards the "bottom" of a function that bends downwards.

**Debugging habit.** If training diverges at some learning rate, estimate $\lambda_{\max}$. If it is above $2/\eta$, the step is too big for that curvature.

?? Why do people use Hessian-vector products instead of the full Hessian for big models?
- The full Hessian is not defined.
- *The full Hessian has $n^2$ entries, while $Hv$ can be found at about the cost of two backward passes.
- Hessian-vector products are more accurate.
- The Hessian is always zero.
>> You can learn the top curvatures from repeated products without ever storing the matrix.

## 5
**Sharpness and training.** Sagun and colleagues (2017) looked at the Hessian of neural network losses and found most eigenvalues sit very close to zero, with a handful of large outliers. So the loss surface has many nearly flat directions and a few sharp ones. Cohen and colleagues (2021) found that with full-batch gradient descent the sharpest eigenvalue rises during training until it reaches about $2/\eta$ and then hovers there, with the loss still falling over longer stretches. They called this the "edge of stability", and it contradicts the classical advice to pick a step size below the curvature limit.

**Flat minima.** The idea that flat minima generalise better has a long history, and it led Foret and colleagues (2021) to propose sharpness-aware minimisation (SAM): train the model at the worst point in a small neighbourhood, so it settles in a region where the loss is low everywhere nearby. It improved test accuracy on several image tasks. Whether sharpness really *causes* poor generalisation is disputed, since a network can be rescaled to look sharper without changing what it computes.

**Where it is heading.** Cheap curvature estimates are now used to prune and quantise weights, to choose learning rates, and in optimisers that precondition the update by curvature ([[newton]]). Studying how the Hessian spectrum changes during pretraining of large language models is a growing way to understand instabilities such as loss spikes ([[loss-spikes]]).

Open: which features of curvature matter for generalisation; how to track it cheaply at the scale of billions of parameters; and why training so often works despite the loss being non-convex and full of saddles ([[loss-landscape]], [[convexity]]).

?? What did Cohen and colleagues (2021) observe about full-batch gradient descent?
- The curvature always falls to zero.
- *The sharpest curvature rises until it hovers near $2/\eta$, the edge of stability.
- The loss never decreases.
- The Hessian becomes negative everywhere.
>> The learning rate and the sharpest direction settle at the threshold where plain theory says things should diverge, yet training continues.

@@ taylor
say: Close to any point, a smooth function looks like a straight line, and a little closer still like a parabola, and optimisers use these simple stand-ins to decide where to step.
mixup: A Taylor approximation is only good near the point you built it at. Far away it can be badly wrong, and adding more terms does not always help, because some series stop working beyond a certain distance.
real: Brook Taylor published the general series in 1715, but the idea is older. Madhava of Sangamagrama, in Kerala, India, around the year 1400, found series for sine, cosine and arctangent, centuries before European mathematicians. Today the same trick lets an optimiser replace a complicated loss with a simple curve near its current position.

## 1
Zoom in on a map of the Earth. At world scale the surface is a ball. At the scale of a city it looks flat, and you can walk with a flat street map. That is not because the Earth is flat. It is because *any smooth curve looks like a straight line if you look closely enough*.

Zoom out a little and the straight line is no longer perfect: you notice the ground bends. A small bend is a parabola, the shape of a bowl, and a line plus a bend is a much better description than the line alone.

That is the idea of this page. Near a point, you can swap a complicated function for a simple one, a line or a parabola, that matches it there. The closer you stay, the better the swap. This is called a **Taylor approximation**, and it is how a computer can find its way down a landscape it can only feel under its feet.

?? Why can a flat street map work for walking around a city on a round Earth?
- Because the Earth is flat.
- *Over a small enough area, any smooth curve is almost a straight line.
- Because city maps are printed larger.
- Because walking changes the shape of the ground.
>> Zoomed in, a smooth surface is well described by a flat one, and that is the core of Taylor approximation.

## 2
A **Taylor approximation** rebuilds a function near a point $a$ from its derivatives at that one point ([[derivative]]):

$$f(a + h) \approx f(a) + f'(a)\,h + \tfrac12 f''(a)\,h^2 + \tfrac16 f'''(a)\,h^3 + \cdots$$

- **First order**: just the value and the slope, a straight line (the tangent).
- **Second order**: add the curvature, a parabola.
- **More terms**: a closer fit, over a wider range.

**Why it matters.** Almost every computation about a complicated function can be done on a simple stand-in instead. A line is easy to follow. A parabola has a bottom you can find in one step.

**Where you meet it.**

- Gradient descent is a first-order step: it trusts the tangent line.
- [[newton|Newton's method]] uses the parabola and jumps to its lowest point.
- Estimating how much a model's loss changes when you round its weights ([[quantisation]]).
- Small changes in an input: how much does the output move if the input moves a little?

**What it is not.** It is not a promise that the function equals the series everywhere. The approximation is local, and the *error* is smaller than the last term you kept, but only when $h$ is small.

**How to think about it.** A Taylor series is a way of reading a function from a single point: the value, the slope, the bend, and so on, each a finer description. It needs [[derivative]] to define the terms and [[hessian|curvature]] for the second-order one (many dials use [[partial-derivative|partial derivatives]]). It leads to [[newton]] and to the picture of a [[loss-landscape]] as locally bowl-like.

?? What does the second-order term of a Taylor approximation add to the straight-line one?
- The function's average value.
- *The curvature, so the stand-in is a parabola rather than a line.
- The location of the origin.
- Nothing, it just rescales.
>> The $\tfrac12 f'' h^2$ term describes how the slope changes, which bends the line into a parabola.

## 3
**Example 1: the exponential near 0.** For $f(x) = e^x$ at $a = 0$, every derivative equals 1 at 0, so

$$e^x \approx 1 + x + \tfrac12 x^2.$$

Test it at $x = 0.5$. The true value is $e^{0.5} = 1.6487$.

| Order | Approximation | Error |
|---|---|---|
| 0 (just $f(a)$) | 1 | 0.649 |
| 1 (line) | 1 + 0.5 = 1.5 | 0.149 |
| 2 (parabola) | 1.5 + 0.125 = 1.625 | 0.024 |

Each extra term cuts the error. At $x = 0.1$ the line gives 1.1 against a true 1.1052, an error of 0.005; the parabola gives 1.105, an error of 0.0002.

**Example 2: a square root.** What is $\sqrt{4.2}$ without a calculator? Let $f(x) = \sqrt{x}$ at $a = 4$. Then $f(4) = 2$, $f'(4) = \frac{1}{2\sqrt4} = 0.25$, and $f''(4) = -\frac{1}{4 \cdot 4^{3/2}} = -\frac{1}{32}$.

With $h = 0.2$:

- Line: $2 + 0.25(0.2) = 2.05$.
- Parabola: $2.05 + \tfrac12(-\tfrac1{32})(0.04) = 2.05 - 0.000625 = 2.049375$.

The true value is $2.04939$. The parabola is right to five places.

**Example 3: a loss function.** If a loss near the current weights $w$ is $L(w + \delta) \approx L + g\delta + \tfrac12 h\delta^2$, with slope $g$ and curvature $h > 0$, then the lowest point of the parabola is at $\delta = -g/h$. That one line is the heart of Newton's method.

?? Using the line approximation $\sqrt{4 + h} \approx 2 + h/4$, what is $\sqrt{4.2}$ estimated as?
- 2.2
- 2.02
- *2.05
- 2.5
>> $h = 0.2$, so $2 + 0.2/4 = 2.05$.

## 4
**Errors follow a rule.** If you keep terms up to order $n$, the error is of size $O(h^{n+1})$. So halving $h$ cuts a first-order error by about 4 and a second-order error by about 8.

```python
import sympy as sp
x = sp.symbols("x")
print(sp.series(sp.exp(x), x, 0, 4))       # 1 + x + x**2/2 + x**3/6 + O(x**4)
print(sp.series(sp.sin(x), x, 0, 6))       # x - x**3/6 + x**5/120 + O(x**6)
```

The same expansion gives the finite-difference formulas used to estimate derivatives numerically. The central difference $\frac{f(a+h) - f(a-h)}{2h}$ has error $O(h^2)$, because the even terms cancel. With 64-bit floats the best $h$ is near $\epsilon^{1/3} \approx 6 \times 10^{-6}$: smaller steps lose accuracy to rounding ([[floating-point]]). This is why you check gradients by finite differences with a tolerance, not exact equality ([[autodiff]]).

**In machine learning.**

- **Loss change under a perturbation.** At a trained minimum the slope is near zero, so $\Delta L \approx \tfrac12\,\delta^\top H\,\delta$. This estimates the cost of pruning or rounding weights without re-running the model. Optimal Brain Damage (LeCun, Denker and Solla, 1990) used the diagonal of the Hessian this way, and Optimal Brain Surgeon (Hassibi and Stork, 1993) used the full matrix.
- **Importance scores.** First-order Taylor terms $g_i w_i$ estimate how much the loss would change if weight or neuron $i$ were removed, and Molchanov and colleagues (2019) used the square $(g_i w_i)^2$ as an importance score for pruning.
- **Linearisation of a network.** Treating a network as its first-order Taylor expansion in the weights gives a linear model whose properties can be studied exactly.

**Limits and failure modes.**

| Situation | What goes wrong |
|---|---|
| Step $h$ too large | The error terms dominate; a "descent" step goes uphill |
| Non-smooth function (ReLU kink, absolute value) | The derivative jumps; the expansion fails at the kink |
| Series with a finite radius (e.g. $\ln(1+x)$, radius 1) | Adding terms *diverges* for $|x| > 1$ |
| Flat or negative curvature | The parabola has no bottom, so the Newton jump is not valid |

**Habit.** When an optimiser misbehaves, ask whether the step is inside the region where the local model is trustworthy. Trust-region methods do exactly this: they limit the step size so the stand-in stays accurate.

?? Why does the central difference formula $\frac{f(a+h) - f(a-h)}{2h}$ have error $O(h^2)$ rather than $O(h)$?
- It uses twice as many points.
- *The terms of even order cancel when you subtract the two Taylor expansions.
- It avoids floating-point numbers.
- It only works for quadratics.
>> The $h^2$ terms in $f(a+h)$ and $f(a-h)$ are equal and cancel, leaving the next error at $h^3$ before dividing by $h$.

## 5
**History.** Madhava's school in Kerala found series for trigonometric functions from around 1400 onwards; Taylor (1715) gave a general method; Maclaurin's name is attached to the special case at zero. The ideas were developed into modern analysis by Cauchy, who also showed that a smooth function need not equal its Taylor series.

**Pruning and sensitivity.** LeCun and colleagues (1990) and Hassibi and Stork (1993) used second-order Taylor expansions of the loss to decide which weights to remove. Frantar and colleagues (2022) revived the second-order idea for large models with GPTQ, which rounds the weights of a trained language model layer by layer to few bits, using curvature information to correct each rounding error as it goes ([[quantisation]]).

**Explaining a single prediction.** Koh and Liang (2017) used a Taylor expansion of the loss to estimate how a model's parameters, and so its predictions, would change if one training example were removed or changed, without retraining. It needs inverse-Hessian-vector products, which are expensive at scale, and the estimates can be unreliable in deep networks where the loss is far from quadratic.

**Wide networks as linear models.** Jacot and colleagues (2018) showed that for very wide networks trained by gradient descent, the network behaves like its first-order Taylor expansion around the starting weights (the neural tangent kernel), and Lee and colleagues (2019) made the linear-model description precise. It explains some behaviour in the infinite-width limit, but practical networks learn features and move away from the linear regime.

Open: when a local picture explains a large model's behaviour, and when it hides what matters; how far one can trust a local approximation while editing or steering a model ([[interpretability]], [[steering]]).

?? What did Jacot and colleagues (2018) show about very wide networks?
- That they cannot be trained.
- *That they behave like their first-order Taylor expansion around the starting weights during training.
- That they have no parameters.
- That they always overfit.
>> In the infinite-width limit the network stays close to its linearisation, giving a tractable kernel description.

@@ newton
say: Newton's method uses the curvature as well as the slope, fitting a parabola at the current point and jumping straight to its lowest point.
mixup: Newton's method is not simply "gradient descent but faster". It can jump the wrong way if the curvature is negative or tiny, and for a model with billions of parameters the matrix it needs is too big to store.
real: R's glm() function, which fits logistic regression in statistics packages, uses iteratively reweighted least squares. Nelder and Wedderburn (1972) introduced generalised linear models with this fitting method. For logistic regression it is exactly Newton's method, and it typically settles in a handful of iterations.

## 1
You are walking down into a valley in fog, and you want to reach the bottom. The usual approach is to feel the slope and take a step downhill. If the slope is steep, take a bigger step; if gentle, a smaller one. This works, but you creep, and you cannot tell how big a step is safe.

Now suppose you can also feel *how the slope changes*. If the ground is curving up quickly, the bottom is close, so take a short step. If the curve is gentle, the bottom is far, so take a long one.

Even better, you can imagine the smooth bowl that matches the ground under your feet, and walk straight to the bottom of that bowl in one go. The ground is not exactly a bowl, so you land near the bottom rather than on it. Then you do it again from there.

That is **Newton's method**: use the slope *and* the bend to decide not just the direction but how far to jump.

?? What extra information does Newton's method use compared with plain downhill walking?
- The colour of the ground.
- *How quickly the slope changes (the curvature), which tells it how far to go.
- A map of the whole valley.
- The weather.
>> The curvature turns "which way is down" into "how far down the nearest bowl bottom is".

## 2
**Newton's method for optimisation** replaces the function near the current point with its second-order Taylor approximation ([[taylor]]), a parabola, and moves to the parabola's minimum. In one dimension:

$$x_{\text{new}} = x - \frac{f'(x)}{f''(x)}.$$

With many dials, slope becomes the gradient $g$ and curvature the Hessian $H$ ([[hessian]]):

$$\theta_{\text{new}} = \theta - H^{-1} g.$$

Compare with [[gradient-descent]], which steps by $\theta - \eta\,g$ with a learning rate $\eta$ that you must choose. Newton replaces the single number $\eta$ with the inverse of the curvature, so a steep, narrow direction gets a short step and a gentle direction gets a long one, automatically.

**Why it matters.** Near a minimum, Newton's method converges *quadratically*: the number of correct digits roughly doubles each step. Gradient descent gains about the same number of digits each step.

**Where you meet it.** Statistics packages fit logistic regression with Newton-type iterations ([[logistic]], [[glm]]). Scientific computing uses it everywhere. For large neural networks it is too costly in its plain form, but approximations bring it in.

**What it is not.** It is not safe from the start: far from a minimum, or where the curvature is negative or near zero, the parabola is a poor model and the jump can go wild. It also finds *stationary* points (slope zero), not only minima.

**How to think about it.** Gradient descent follows a line; Newton follows a bowl. It needs [[hessian|curvature]] (to know the bowl's shape) and [[taylor|Taylor approximation]] (to build the bowl), and it leads to [[loss-landscape|loss landscapes]], where the shape of the terrain explains why some problems are easy and others are not.

?? In one dimension, the Newton step divides the slope by the curvature. What happens where the curvature is very small?
- The step becomes very small.
- *The step becomes very large, which is risky because the parabola is nearly flat.
- The method stops.
- The step reverses sign automatically.
>> Dividing by a tiny curvature gives a huge jump, a sign that the local bowl is a poor guide.

## 3
**One dimension, by hand.** Minimise $f(x) = e^x - 2x$. The slope is $f'(x) = e^x - 2$ and the curvature is $f''(x) = e^x$. The true minimum is at $x = \ln 2 = 0.6931$ (where $f' = 0$).

Start at $x_0 = 0$. The rule is $x \leftarrow x - (e^x - 2)/e^x$.

| Step | $x$ | Error $\lvert x - 0.6931 \rvert$ |
|---|---|---|
| 0 | 0 | 0.693 |
| 1 | 1.0000 | 0.307 |
| 2 | 0.7358 | 0.043 |
| 3 | 0.6940 | 0.0009 |
| 4 | 0.693148 | 0.0000004 |

Check step 1: $f'(0) = -1$, $f''(0) = 1$, so $x = 0 - (-1)/1 = 1$. Check step 2: $f'(1) = 0.718$, $f''(1) = 2.718$, so $x = 1 - 0.264 = 0.736$.

Notice the errors: 0.043, then 0.0009, then 0.0000004. Each error is roughly the square of the one before (times a constant near one half). That is quadratic convergence.

**Gradient descent on the same problem** with a hand-picked step $\eta = 0.3$: the errors after five steps are 0.39, 0.20, 0.09, 0.04, 0.016. After five steps, still about two decimal places off, while Newton was accurate to many places.

**Two dimensions, one jump.** For $f(x, y) = x^2 + 10y^2$ at $(1, 1)$: gradient $(2, 20)$, Hessian $\mathrm{diag}(2, 20)$, so

$$H^{-1}g = (2/2,\; 20/20) = (1, 1), \qquad \text{new point} = (1,1) - (1,1) = (0, 0).$$

Newton reaches the minimum in a single step, whatever the stretch of the valley. For a perfect quadratic it always does.

?? Why does Newton's method reach the minimum of $x^2 + 10y^2$ in one step?
- The function is flat.
- *The function is exactly a parabola, so the second-order model is exact and its minimum is the true minimum.
- Because it picks the learning rate by luck.
- Because it ignores the gradient.
>> The Taylor model matches a quadratic perfectly, so jumping to the model's minimum lands on the true one.

## 4
```python
import numpy as np

def newton(grad, hess, x0, steps=20, tol=1e-10, damping=1e-6):
    x = np.array(x0, dtype=float)
    for _ in range(steps):
        g = grad(x)
        if np.linalg.norm(g) < tol:
            break
        H = hess(x) + damping * np.eye(len(x))     # keep H invertible
        x = x - np.linalg.solve(H, g)               # never form H^-1 explicitly
    return x
```

**Costs.** For $n$ parameters, storing $H$ takes $n^2$ numbers, and solving $Hp = g$ takes about $n^3$ operations ([[inverse]]). That is fine for $n = 100$ (logistic regression with a hundred features) and impossible for $n = 10^9$.

**Making it safe.**

- **Damping** (Levenberg-Marquardt): solve $(H + \lambda I)p = g$. A large $\lambda$ turns the step into small gradient descent; a small $\lambda$ into Newton.
- **Line search or trust region**: do not accept the full jump if the function does not decrease enough; shrink it.
- **Non-convexity**: if $H$ has negative eigenvalues, the "bottom" is a saddle or a peak. Modify $H$ to be positive definite, or use a trust region that handles negative curvature.

**Cheaper relatives.**

| Method | Idea | Memory |
|---|---|---|
| Gauss-Newton | Use $J^\top J$ instead of $H$ (least squares) | $n^2$ |
| BFGS | Build up an approximate inverse Hessian from past gradients | $n^2$ |
| L-BFGS | Keep only the last 5 to 20 gradient pairs | $O(mn)$ |
| Newton-CG / Hessian-free | Solve $Hp = g$ with conjugate gradients using Hessian-vector products | $O(n)$ |
| K-FAC, Shampoo | Approximate curvature by small matrices per layer | per layer |

`scipy.optimize.minimize` offers `method="Newton-CG"`, `"BFGS"`, `"L-BFGS-B"` and `"trust-ncg"`.

**Logistic regression as Newton.** With predictions $\hat p$ and weights $W = \mathrm{diag}(\hat p(1-\hat p))$, the Hessian of the loss is $X^\top W X$. The update is a weighted least-squares solve, which is why the method is called iteratively reweighted least squares.

**Debugging.** If a Newton iteration diverges, check three things: the starting point is far from the minimum, $H$ is not positive definite, or the problem is badly scaled ([[feature-scaling]]).

?? Why is L-BFGS popular for medium-sized problems?
- It needs no gradient.
- *It approximates the effect of the inverse Hessian using only a few recent gradient pairs, so memory stays small.
- It always finds the global minimum.
- It stores the whole Hessian.
>> L-BFGS keeps a short history of steps and gradients to build a curvature-aware direction cheaply.

## 5
**History.** Newton described the method in the late 1660s for finding roots of polynomials, and Raphson published a simplified version in 1690, so it is often called Newton-Raphson. Applied to the gradient, it becomes an optimiser.

**Why deep learning mostly used first-order methods.** Plain Newton needs the Hessian, which is far too large, and neural-network losses are non-convex. Martens (2010) showed that Hessian-free optimisation, using Hessian-vector products and conjugate gradients, could train deep networks that were then hard to train. Martens and Grosse (2015) proposed K-FAC, which approximates the curvature layer by layer with Kronecker products of small matrices, giving second-order-like steps at moderate cost.

**Shampoo and its descendants.** Gupta, Koren and Singer (2018) proposed Shampoo, which keeps a small matrix for each tensor dimension and uses their inverse roots to rescale the gradient, a Kronecker-factored curvature-like preconditioner. Vyas and colleagues (2024) proposed SOAP, which runs Adam in the basis that Shampoo's statistics provide, aiming for similar quality with easier tuning. These and related methods have been reported to reduce the number of training steps for large models, at the price of extra computation and memory per step. Whether the saving wins once that cost is counted depends on scale and hardware.

**Theory.** For smooth, strongly convex problems, Newton converges quadratically near the answer. Cubic-regularised Newton (Nesterov and Polyak, 2006) gives global guarantees without convexity, but the guarantees are for problems far simpler than deep networks.

Open: whether curvature information helps at the largest scales once the cost of using it is counted; how to precondition cheaply and stably in low precision ([[mixed-precision]]); and how the geometry of the loss relates to the generalisation of what is learned ([[loss-landscape]], [[optimisers]]).

?? What does K-FAC (Martens and Grosse, 2015) do?
- Removes the need for gradients.
- *Approximates the curvature of each layer using Kronecker products of small matrices, making second-order-like steps affordable.
- Doubles the learning rate.
- Replaces backpropagation.
>> Layer-wise Kronecker factors give an inexpensive, structured approximation to the full curvature matrix.

@@ inverse
say: The inverse of a matrix undoes what the matrix does, so multiplying by it solves a whole set of linear equations at once.
mixup: In practice you almost never compute an inverse and multiply. Solving the equations directly is faster and more accurate, and some matrices have no inverse at all.
real: In 1801 Carl Friedrich Gauss used the method of least squares to work out the orbit of the newly found dwarf planet Ceres from about 40 days of observations, so astronomers could find it again after it passed behind the Sun. He published his least squares method in 1809. Fitting a line to noisy points by solving a small set of linear equations is still the same calculation behind linear regression.

## 1
Suppose a machine takes a message and scrambles it by a fixed rule: shift every letter by three places. To get the message back you need the machine that shifts every letter back by three. That second machine **undoes** the first.

A matrix is a machine for numbers: it takes a list of numbers and turns it into another list (it can stretch, rotate or mix them). The **inverse** of a matrix is the machine that undoes it. Apply the matrix, then its inverse, and you are back where you started.

This is useful because many puzzles are of the form: "I know what the machine did and what came out. What went in?" If you have the undo machine, you feed the output through it and read off the answer. With one inverse, you can solve every such puzzle for that machine.

Not every machine can be undone. If it squashes two different inputs to the same output, there is no way to know which one you started with.

?? When can a matrix machine not be undone?
- When it is made of small numbers.
- *When it squashes different inputs onto the same output, so the original cannot be recovered.
- When it has more than one row.
- Never; every matrix has an inverse.
>> If two inputs give the same output, there is no single answer for "what went in".

## 2
For a square [[matrix]] $A$, the **inverse** $A^{-1}$ is the matrix with

$$A^{-1}A = A A^{-1} = I,$$

where $I$ is the identity (the matrix that changes nothing). If $A$ transforms a vector $x$ into $b$, then $A^{-1}$ takes $b$ back to $x$:

$$Ax = b \quad\Longrightarrow\quad x = A^{-1}b.$$

So solving a set of linear equations $Ax = b$ is the same as inverting.

**When it exists.** A square matrix is invertible exactly when its [[determinant]] is not zero. A zero determinant means the matrix squashes space flat, losing information. Such a matrix is **singular**.

**Where you meet it.** Linear regression solves the **normal equations** $(X^\top X)\,w = X^\top y$, giving $w = (X^\top X)^{-1} X^\top y$ in one step ([[closed-form]], [[regression]]). Gaussian models use inverse covariance matrices. Second-order optimisers use the inverse of the curvature ([[newton]]).

**What it is not.** It is not "one over the matrix", and it is not the transpose (though for special matrices, such as a [[unitary]] matrix, the inverse *is* the conjugate transpose). It is also not usually something you compute explicitly.

**How to think about it.** Every matrix is a transformation, and the inverse is the reverse transformation. "Solve $Ax = b$" and "undo $A$" are the same question. It builds on [[matrix]] (what is being undone) and leads to [[closed-form]] (answers found in one step) and to [[unitary]] (transformations that are trivially undone). Its numerical trouble is described by the matrix's [[svd|singular values]].

?? When does a square matrix have an inverse?
- When all its entries are positive.
- *When its determinant is not zero.
- When it has exactly two rows.
- When it equals its own transpose.
>> A non-zero determinant means the matrix does not collapse space, so the action can be reversed.

## 3
**A 2×2 by hand.** Take

$$A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.$$

For a 2×2 matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, the inverse is $\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Here $ad - bc = 2 \cdot 1 - 1 \cdot 1 = 1$, so

$$A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}.$$

Check: $A A^{-1}$ has first row $(2 \cdot 1 + 1 \cdot (-1),\; 2(-1) + 1 \cdot 2) = (1, 0)$ and second row $(1 - 1,\; -1 + 2) = (0, 1)$. That is $I$.

**Solve two equations at once.** $2x + y = 5$ and $x + y = 3$:

$$\begin{pmatrix} x \\ y \end{pmatrix} = A^{-1}\begin{pmatrix} 5 \\ 3 \end{pmatrix} = \begin{pmatrix} 5 - 3 \\ -5 + 6 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}.$$

Check: $2(2) + 1 = 5$ and $2 + 1 = 3$.

**Linear regression in one step.** Fit $y = w_0 + w_1 x$ to the points $(1, 2)$, $(2, 3)$, $(3, 5)$. Build $X$ with a column of ones and a column of $x$ values. Then

$$X^\top X = \begin{pmatrix} 3 & 6 \\ 6 & 14 \end{pmatrix}, \qquad X^\top y = \begin{pmatrix} 10 \\ 23 \end{pmatrix}.$$

The determinant is $3 \cdot 14 - 6 \cdot 6 = 6$, so $(X^\top X)^{-1} = \frac16\begin{pmatrix} 14 & -6 \\ -6 & 3 \end{pmatrix}$ and

$$w = \tfrac16\begin{pmatrix} 14 \cdot 10 - 6 \cdot 23 \\ -6 \cdot 10 + 3 \cdot 23 \end{pmatrix} = \tfrac16\begin{pmatrix} 2 \\ 9 \end{pmatrix} = \begin{pmatrix} 0.333 \\ 1.5 \end{pmatrix}.$$

The line is $y = 0.33 + 1.5x$. Its predictions $1.83, 3.33, 4.83$ miss the data by $+0.17$, $-0.33$, $+0.17$, which add up to zero as they should.

?? In the regression example, what is the determinant of $X^\top X$?
- 3
- 14
- *6
- 0
>> $3 \times 14 - 6 \times 6 = 42 - 36 = 6$.

## 4
```python
import numpy as np

A = np.array([2.0, 1.0, 1.0, 1.0]).reshape(2, 2)
b = np.array([5.0, 3.0])

x = np.linalg.solve(A, b)          # preferred: LU factorisation, no inverse formed
Ainv = np.linalg.inv(A)            # only if you truly need the inverse itself

# Least squares: do not form (X^T X)^-1
X = np.array([1, 1, 1, 2, 1, 3], float).reshape(3, 2)
y = np.array([2.0, 3.0, 5.0])
w, *_ = np.linalg.lstsq(X, y, rcond=None)      # SVD-based, handles rank deficiency
```

**Why solve rather than invert.** Solving $Ax = b$ by LU factorisation costs about $\tfrac23 n^3$ operations. Forming the inverse costs about three times as much, and multiplying by it is usually less accurate. Inverting a $10{,}000 \times 10{,}000$ matrix needs about $\tfrac23 \times 10^{12}$ operations just to factor, and stores $10^8$ numbers, 800 MB at 64-bit precision.

**Conditioning.** The **condition number** $\kappa = \sigma_{\max}/\sigma_{\min}$ (ratio of largest to smallest singular value, see [[svd]]) says how much errors are amplified. A relative error of about $\kappa \times 10^{-16}$ is to be expected in 64-bit arithmetic, so $\kappa = 10^{8}$ leaves about eight correct digits ([[floating-point]]). The normal equations *square* it: $\kappa(X^\top X) = \kappa(X)^2$. That is why QR or SVD-based solvers are preferred to $(X^\top X)^{-1}$ for regression.

**When there is no inverse, or it is unreliable.**

| Situation | Remedy |
|---|---|
| Singular (collinear features) | Pseudo-inverse via SVD, or drop features |
| Nearly singular | Add a ridge term: solve $(X^\top X + \lambda I)w = X^\top y$ ([[regularisation]], [[l1-l2]]) |
| Symmetric positive definite | Cholesky factorisation, about twice as fast as LU |
| Very large and sparse | Iterative solvers such as conjugate gradients |
| Small update to a known inverse | Sherman-Morrison or Woodbury identity: update, do not re-invert |

**Debugging habit.** If a regression gives huge weights that flip with tiny changes in the data, look at the condition number of the design matrix before blaming the model. Duplicated or highly correlated features make it enormous ([[correlation]]).

?? Why is `np.linalg.solve(A, b)` usually better than `np.linalg.inv(A) @ b`?
- It gives a different answer on purpose.
- *It is cheaper and more accurate, because it never forms the inverse.
- It works on non-square matrices only.
- It does not need floating-point numbers.
>> Factorising and back-substituting avoids extra work and extra rounding error.

## 5
**Faster algorithms.** Strassen (1969) showed that two $n \times n$ matrices can be multiplied in about $n^{2.81}$ operations rather than $n^3$, and that inversion is no harder than multiplication, up to constants. Since then the best known exponent has fallen slowly, to about 2.37 in recent work (for example Alman and colleagues, 2024), though these algorithms are impractical at ordinary sizes. Fawzi and colleagues (2022) used reinforcement learning (AlphaTensor) to discover new multiplication schemes for small matrices, beating the best known counts in some cases.

**Approximate inverses.** Iterative schemes such as Newton-Schulz refine a guess for the inverse with only matrix multiplications, which GPUs do very well ([[gpu]]). Randomised numerical linear algebra (Halko, Martinsson and Tropp, 2011) uses random sketches to get approximate factorisations of huge matrices cheaply. Both ideas show up in optimisers that need inverse roots of statistics matrices ([[newton]]).

**Structure helps.** If a matrix is orthogonal or unitary, its inverse is its transpose, free of cost ([[unitary]]). If it is low-rank plus a diagonal, the Woodbury identity gives the inverse from a much smaller system ([[low-rank]]). Gaussian processes need an $n \times n$ inverse, which is why they are limited to a few thousand points without approximations ([[gaussian-processes]]).

**In scientific machine learning.** Learned surrogates and neural operators are trained to approximate the inverse of a differential operator, so that a trained network can stand in for an expensive solver ([[ai-for-science]]). The hard parts are guaranteeing accuracy and handling ill-posed problems where the true inverse is unstable.

Open: the true complexity of matrix multiplication and inversion; stable low-precision inverses on AI hardware; and the right balance between exact solves and cheap, approximate, learned ones.

?? What did Strassen (1969) show?
- That every matrix has an inverse.
- *That matrices can be multiplied in fewer than $n^3$ operations, and that inversion is no harder than multiplication.
- That regression needs no inverse.
- That GPUs are faster than CPUs.
>> His divide-and-conquer scheme needs about $n^{2.81}$ operations, and inversion can be reduced to multiplication.
