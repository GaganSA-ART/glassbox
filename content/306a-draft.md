@@ l1-l2
say: An L2 penalty shrinks every weight smoothly towards zero, while an L1 penalty pushes many weights exactly to zero, which leaves a simpler model.
mixup: L1 and L2 are not two names for the same thing. L2 makes all weights smaller but almost never zero; L1 switches some weights off completely, which is why it can pick features. Neither one makes a model more accurate by magic: both trade a little fit on the training data for stability.
real: Robert Tibshirani introduced the lasso, an L1-penalised regression, in 1996. He showed it on a medical data set from Stamey and colleagues (1989), where eight measurements taken from men with prostate cancer were used to predict the level of a blood marker. The lasso kept a handful of the measurements and set the rest to exactly zero, giving a model a doctor could read.

## 1
Imagine you are packing for a trip and the airline charges you for weight. You could pay a small fee for every kilogram, or you could be told that every bag has a fixed cost per item.

Think of a model as a bag of dials, one per input. Each dial can be turned up to say "this input matters a lot". Left alone, the model will turn up many dials a little to fit every wobble in the data, even the wobbles that are just noise.

A **penalty** is a charge for turning dials up. Two kinds are common.

- The **square charge** (L2) makes big dials very expensive but small dials almost free. So the model turns every dial down a bit, and none all the way to zero.
- The **flat charge** (L1) costs the same for each unit of turn, however big the dial. So a dial that is not worth its price gets turned all the way down to zero.

After paying either charge, the model is simpler and less jumpy. With the flat charge, whole dials disappear, so you can see which inputs it really used.

?? What is the main visible difference between the flat charge (L1) and the square charge (L2)?
- L1 makes the model bigger.
- *L1 can switch some dials off completely, while L2 only turns them all down a little.
- L2 only works on small data.
- There is no difference.
>> A flat cost per unit of weight makes zero the best choice for unhelpful weights; a square cost never quite reaches zero.

## 2
**L1 and L2 penalties** are two ways of adding a size cost to the loss that a model minimises. This is the main tool of [[regularisation]].

Write the usual loss as $\text{Loss}(w)$, where $w$ holds the weights. Then:

$$\text{L2 (ridge): } \text{Loss}(w) + \lambda \sum_j w_j^2 \qquad\qquad \text{L1 (lasso): } \text{Loss}(w) + \lambda \sum_j |w_j|$$

The number $\lambda$ is the strength of the penalty. At zero you get the original model. As it grows, the weights are squeezed harder. You choose it by testing on held-out data ([[hyperparameters]], [[cross-validation]]).

**Why it matters.** A model with too much freedom memorises noise ([[overfitting]]). Penalising weight size trades a little bias for a large drop in variance ([[bias-variance]]). When two inputs carry almost the same information, an unpenalised model may give them huge opposite weights that cancel each other; a penalty keeps them sensible.

**Where you meet it.** Credit scoring and medical risk models, where simple and stable models are wanted. In deep learning, the L2 penalty appears as [[weight-decay]].

**What it is not.** It is not [[dropout]], and it does not look at the data when it penalises: the cost depends only on the weights. It also does not choose your features for you unless you use L1, and even then only in the sense of dropping some.

**How to think about it.** Picture a budget for total weight. L2 spreads the budget across all inputs, giving a little to each. L1 spends it on the few inputs that earn it and gives the rest nothing. Both are the same idea, a price on complexity, applied through a different measure of "size" ([[norms]]). Both come from [[learning]] being a trade between fitting the data and staying simple, and the penalty is how that trade is written down so [[gradient-descent]] can act on it.

?? Which penalty adds up the absolute values of the weights?
- L2
- *L1
- Both of them
- Neither
>> L1 sums the absolute values, |w|; L2 sums the squares.

## 3
**One weight, worked by hand.** Suppose the unpenalised best value of a single weight is $w = 3$. The loss is $(w - 3)^2$. Add a penalty and find the new minimum.

**L2:** minimise $(w-3)^2 + \lambda w^2$. Set the slope to zero: $2(w-3) + 2\lambda w = 0$, so

$$w = \frac{3}{1 + \lambda}$$

**L1:** minimise $(w-3)^2 + \lambda |w|$. For $w > 0$ the slope is $2(w-3) + \lambda = 0$, so $w = 3 - \lambda/2$, but only while that is above zero. Otherwise the answer is $0$.

| $\lambda$ | L2 weight | L1 weight |
|---|---|---|
| 0 | 3.00 | 3.00 |
| 1 | 1.50 | 2.50 |
| 2 | 1.00 | 2.00 |
| 4 | 0.60 | 1.00 |
| 6 | 0.43 | 0.00 |
| 10 | 0.27 | 0.00 |

Look at the last two rows. L2 keeps shrinking but never reaches zero. L1 loses a fixed amount of weight per step in $\lambda$, hits zero at $\lambda = 6$ and stays there.

**Why the corner matters.** The L1 penalty has a sharp point at zero. Near zero, the pull towards zero has constant strength $\lambda$, however small the weight is. The data's pull is only $2 \times$ (distance from 3), so once the penalty beats the data's pull, zero wins. For L2, the pull towards zero fades as the weight shrinks, so it never gets there.

**Many weights.** The same happens in each dial separately, which is why L1 gives sparse models: with 100 inputs and a good $\lambda$, you might end up with 12 non-zero weights.

**Scale matters.** The penalty treats a weight on "income in dirhams" and "age in years" the same, so inputs must be on a similar scale first ([[feature-scaling]]).

?? In the table, what is the L1 weight when λ = 10?
- 0.27
- 3.00
- *0
- -2
>> The L1 weight is 3 - λ/2 until that reaches zero, which happens at λ = 6, and it stays at zero beyond that.

## 4
```python
from sklearn.linear_model import Ridge, Lasso, ElasticNet, LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

ridge = make_pipeline(StandardScaler(), Ridge(alpha=1.0))
lasso = make_pipeline(StandardScaler(), Lasso(alpha=0.1))
enet  = make_pipeline(StandardScaler(), ElasticNet(alpha=0.1, l1_ratio=0.5))
# For classification the knob is C, the INVERSE of the strength
clf = make_pipeline(StandardScaler(),
                    LogisticRegression(penalty="l1", solver="liblinear", C=0.5))
```

**Solving them.** Ridge has a closed form, $w = (X^\top X + \lambda I)^{-1} X^\top y$ ([[closed-form]]), so it is fast and stable even when columns are almost duplicates. The lasso has no closed form because of the corner at zero. It is solved with coordinate descent, which updates one weight at a time using a "soft threshold": move the weight towards zero by $\lambda$ and clip at zero. Scikit-learn's `Lasso` does this, and `LassoCV` or `RidgeCV` choose the strength by cross-validation.

**Practical points.**

- **Standardise first**, or the penalty will punish inputs for the units they happen to use.
- **Do not penalise the intercept**: libraries already leave it out.
- **Strength**: search $\lambda$ on a log scale, say $10^{-4}$ to $10^{2}$ ([[grid-search]]). In scikit-learn, `alpha` is strength but `C` in logistic regression and SVMs is its inverse.
- **Correlated inputs**: if two inputs carry the same signal, L1 tends to keep one at random and drop the other, and which one it keeps can change between samples. Elastic net mixes L1 and L2 to keep correlated groups together.
- **Lasso is a selector, not a proof.** A feature set chosen on one sample may differ on the next; check stability by refitting on bootstrap samples.

| | L2 (ridge) | L1 (lasso) | Elastic net |
|---|---|---|---|
| Weights | all small | many exactly zero | some zero, groups kept |
| Closed form | yes | no | no |
| Correlated inputs | shares weight | picks one | shares, with some zeros |
| Best when | many small effects | few real effects | in between or unsure |

**Deep learning.** The L2 penalty is applied as weight decay inside the optimiser. With Adam-type optimisers, adding L2 to the loss is not the same as shrinking the weights directly, so most libraries offer a separate decoupled version (AdamW) ([[weight-decay]], [[optimisers]]).

?? Why should inputs be standardised before fitting a ridge or lasso model?
- Because standardising makes the weights larger.
- *The penalty is applied to the weights, so inputs measured in different units would be penalised unequally for no good reason.
- Because the intercept needs it.
- It is only needed for deep networks.
>> A weight on a variable measured in tiny units must be huge to matter, so it is taxed more heavily than the same signal in bigger units.

## 5
**The roots.** Ridge regression goes back to Hoerl and Kennard (1970), who showed that adding a small penalty to least squares fixes unstable estimates when inputs are nearly duplicates. Tikhonov had studied the same idea earlier for unstable equations. Tibshirani (1996) brought L1 to regression as the lasso, which fits and selects variables in one step. Zou and Hastie (2005) introduced the elastic net, which fixes the lasso's habit of arbitrarily picking one of a group of correlated inputs.

**A Bayesian reading.** A penalty is the same as a belief about the weights before seeing data. L2 corresponds to a Gaussian prior, and L1 to a Laplace prior, which has a sharp peak at zero ([[bayes]], [[mle]]). Park and Casella (2008) developed a full Bayesian version of the lasso, which gives uncertainty about the weights as well as an estimate.

**Beyond straight lines.** Compressed sensing (Candes, Romberg and Tao, and Donoho, around 2006) showed that L1 can recover a sparse signal exactly from far fewer measurements than once thought possible. That result explains why the corner at zero is so useful and led to new methods in imaging.

**In deep learning.** Loshchilov and Hutter (2017, published 2019) pointed out that L2 in the loss and weight decay in the update are different for adaptive optimisers such as Adam, and proposed decoupled weight decay, now the default in much large-model training. Why it helps generalisation in huge networks is still debated: it does not always act as a limit on capacity, and may mainly change how fast and how far the optimiser travels ([[weight-decay]], [[double-descent]]).

Open: how to pick penalty strength cheaply for very large models, and what penalties do in networks that are big enough to fit the training data perfectly anyway.

?? What did Zou and Hastie's elastic net (2005) add to the lasso?
- A way to avoid standardising inputs.
- *A mix of L1 and L2 penalties that keeps groups of correlated inputs together instead of arbitrarily picking one.
- A closed-form solution.
- A way to remove the penalty strength.
>> The L2 part spreads weight over correlated inputs, and the L1 part still gives sparsity.

@@ business-metrics
say: A model is only worth what it moves in the real world, so measure it with the numbers the business cares about, such as money saved, customers helped and time cut, not just accuracy.
mixup: A better model score does not automatically mean a better business result. A model can improve on accuracy and still lose money, because the score ignores what each kind of mistake costs, how people use the output, and what it costs to run.
real: In 2006 Netflix offered a one million dollar prize to anyone who could improve the accuracy of its movie rating predictions by 10 per cent, and a team called BellKor's Pragmatic Chaos won it in 2009. Netflix later said it had put some of the earlier prize-winning methods into production, but not the final winning blend, because the extra accuracy did not seem worth the engineering effort needed to run it, and because its business was shifting from mailing DVDs to streaming.

## 1
Imagine a bakery that hires a weather forecaster. One forecaster is right 90 times in 100 but never says when a storm will hit on a weekend. Another is right only 80 times in 100 but always warns of weekend rain. The baker cares about weekend rain: that is when she must bake fewer loaves.

Which forecaster is "better" depends on what the baker is trying to do.

A model has the same problem. Its **score**, such as accuracy, tells you how often it is right. But a business does not earn accuracy. It earns money, keeps customers, saves hours and avoids harm. The score matters only because, and only as far as, it moves those things.

So before you build anything, ask: what number in the business should change, by how much, and how will we know the model caused it? Those are the **business metrics**.

?? Why can a model with a higher accuracy score still be worse for a business?
- Accuracy is always wrong.
- *Accuracy ignores how much each kind of mistake costs and what changes in the real world.
- Business people do not understand scores.
- Accuracy cannot be measured.
>> Different mistakes cost different amounts, and a score treats them as equal.

## 2
**Business metrics** are the outcome measures an organisation already tracks: revenue, cost, risk, customer satisfaction, time saved. A **model metric** such as accuracy or AUC measures how well the model predicts. A business metric measures what the prediction changed. Model scores help you build ([[metrics]]); business metrics tell you whether to ship.

**A chain from model to outcome.**

1. **Model metric**: the model catches more fraud.
2. **Product metric**: more fraud is blocked, and fewer good customers are blocked.
3. **Business metric**: losses fall by a sum of money; support calls rise or fall; customers stay or leave.

A model can improve step 1 and make step 3 worse. The usual causes are costs the score ignores, slow or costly serving, users not trusting the output, and side effects such as extra manual work.

**Kinds of business metric.**

- **Money**: revenue gained, cost avoided, losses prevented.
- **Time**: minutes saved per task, cases handled per person.
- **Risk**: incidents, complaints, regulatory findings.
- **Customer**: satisfaction, complaints, churn.
- **Guardrails**: metrics that must not get worse, such as fairness or response time.

**Where you meet it.** Every AI project that survives its first year has a number attached: dollars saved, cases closed. Projects without one tend to be cancelled at the next budget review ([[requirements]], [[adoption]]).

**How to think about it.** Work backwards. Start from the decision the business wants to improve, write down what is gained when it goes right and lost when it goes wrong, and only then pick the model score that best tracks that. A good test of a metric is whether you could use it to say "do not ship". It also links to experiments: to know the model caused a change, you need a comparison ([[ab-test]]), and mistakes have unequal costs ([[cost-sensitive]]).

?? Which of these is a business metric?
- Area under the ROC curve
- *Fraud losses per month in dirhams
- Training loss
- Number of model parameters
>> It is an outcome the business already counts, not a measure of the model's prediction quality.

## 3
**Two fraud models, priced by hand.** A bank screens 1,000,000 card payments a month. Fraud rate is 0.2 per cent, so 2,000 payments are fraud and 998,000 are good.

Assume (illustrative figures):

- Each fraud that gets through costs 150 on average.
- Each false alarm costs 5 (a support call and an annoyed customer).

| | Model A | Model B |
|---|---|---|
| Fraud caught (recall) | 80% | 85% |
| Good payments wrongly blocked | 1% | 3% |
| Frauds caught | 1,600 | 1,700 |
| False alarms | 9,980 | 29,940 |
| Savings from caught fraud (×150) | 240,000 | 255,000 |
| Cost of false alarms (×5) | 49,900 | 149,700 |
| **Net value** | **190,100** | **105,300** |

Model B is better at catching fraud, yet it is worth 84,800 less per month. If you had only looked at recall, you would have shipped the worse model.

Check the arithmetic: A gives $0.80 \times 2{,}000 = 1{,}600$ catches and $0.01 \times 998{,}000 = 9{,}980$ false alarms. B gives $1{,}700$ and $29{,}940$.

**Add the running cost.** If Model B also needs a larger server costing 40,000 a month, its net value falls to 65,300. Costs that sit outside the model matter too.

**Choosing a threshold the same way.** The score threshold is a dial. For each setting, compute net value as above and choose the best ([[thresholds]], [[confusion-matrix]]). That turns an argument about "good accuracy" into arithmetic.

**Baseline.** Value only counts relative to what happens today. What did the old rule catch? That difference is the figure to report ([[baseline]]).

?? In the worked example, why is Model B worth less even though it catches more fraud?
- It is slower.
- *Its extra false alarms cost more than the extra fraud it catches saves.
- It catches less fraud.
- Fraud costs nothing.
>> The extra 100 frauds saves 15,000 but the extra 19,960 false alarms cost 99,800.

## 4
**Turn the business case into code.** Compute the value of each candidate on held-out data and compare it with the model score.

```python
import numpy as np

def net_value(y_true, p, threshold, loss_per_fraud=150.0, cost_per_alarm=5.0):
    flagged = p >= threshold
    caught  = (flagged & (y_true == 1)).sum()
    alarms  = (flagged & (y_true == 0)).sum()
    return caught * loss_per_fraud - alarms * cost_per_alarm

thresholds = np.linspace(0.01, 0.99, 99)
values = [net_value(y_val, p_val, t) for t in thresholds]
best_t = thresholds[int(np.argmax(values))]
```

**Practical points.**

- **Get the cost figures from finance and operations**, not from the data team's guess. Agree them before building and revisit them.
- **Measure the real effect with an experiment.** Offline value is an estimate. A randomised comparison, or a [[shadow]] run, shows the effect in the real process ([[ab-test]]).
- **Report ranges**, not single numbers, since costs are uncertain. Show how the answer changes if a cost doubles.
- **Pair every business metric with guardrails**: a fraud model that cuts losses by blocking a whole customer group has not succeeded ([[fairness]]).
- **Beware Goodhart's law**: once a number becomes a target, it stops being a good measure. If agents are paid on cases closed, cases get closed badly.
- **Delayed outcomes**: fraud chargebacks, loan defaults and churn show up weeks or months later, so plan for that lag in monitoring and evaluation ([[monitoring]]).
- **Unit economics**: for language models, cost per task includes tokens, retries, human review and tool calls ([[unit-economics]], [[cost-per-task]]).

?? Why pair a business metric such as "fraud losses" with guardrail metrics?
- To make reports longer.
- *Because a model can improve the main number while damaging something else that matters, such as customer experience or fairness.
- Because guardrails improve accuracy.
- Because business metrics are noisy.
>> Optimising a single number can hide harm elsewhere.

## 5
**Why the gap exists.** Netflix's story is the classic one: a large gain on a model metric was not worth the system needed to deliver it. Sculley and colleagues (2015) described how real ML systems are mostly everything around the model, with the model code a small part, so improvements that look good in a notebook must be paid for in complexity ([[tech-debt]]).

**Measuring real impact.** Brynjolfsson, Li and Raymond (2023) studied a customer-support firm that gave agents an AI assistant, and found it raised the number of issues resolved per hour on average, with the biggest gains for the least experienced workers. Noy and Zhang (2023) ran an experiment with writing tasks and found that people using ChatGPT finished faster and their work was rated higher. Studies like these matter because they use comparisons, not claims, to say what the tool changed.

**How to run the experiments.** Kohavi, Tang and Xu's book on online controlled experiments (2020) collects the practical lessons from large companies: pick a metric the experiment can move quickly, check that groups are comparable, and expect most ideas to have no effect.

**Open questions.**

- How to measure the business value of language-model assistants whose outputs are open-ended and whose use varies from person to person.
- How to link slow outcomes, such as a loan repaid years later, to a model choice made today.
- How to count harms that never show up as a cost line.

Boards and regulators now ask for evidence of impact and not only of capability, which puts business metrics alongside safety and fairness as a standard question ([[governance]]).

?? What did the Brynjolfsson, Li and Raymond (2023) study of a support team find about an AI assistant?
- It made no difference to anyone.
- *It increased issues resolved per hour on average, with the largest gains for less experienced workers.
- It only helped the most experienced workers.
- It replaced all the agents.
>> The result came from comparing agents with and without the assistant, which is the kind of evidence business metrics need.

@@ closed-form
say: For linear regression with squared error, a formula gives the best weights directly, so no step-by-step searching is needed.
mixup: A closed form is not "the best method" for everything. It exists for a few models, such as linear regression, and it can still be slow or numerically fragile when there are very many features or the features are nearly duplicates.
real: In 1801 the astronomer Giuseppe Piazzi spotted the dwarf planet Ceres, followed it for about six weeks, and then lost it in the glare of the Sun. The young mathematician Carl Friedrich Gauss worked out where it should reappear from the few observations, and it was found again near his prediction at the end of that year. Gauss later said he had used the method of least squares for such calculations, and Legendre first published the method in 1805.

## 1
Imagine you have a scatter of dots on a sheet of paper, and you want to lay a ruler through them so that the ruler is as close to all the dots as possible.

You could do it by trial and error: put the ruler down, nudge it, check, nudge again. That works, and it is how many AI models learn.

But for a straight line, you do not have to search. There is a recipe. You do some adding up of the dot positions, follow a fixed set of steps, and out comes the exact best line. No nudging, no guessing, no waiting.

That is a **closed form**: a formula that gives the answer directly. For a straight-line fit, it is the same answer the nudging would eventually reach, only much sooner.

?? What does a closed-form solution let you skip?
- Collecting data.
- *The repeated trial and error of searching for the best weights.
- Measuring the error.
- Choosing the model type.
>> A formula computes the best answer directly, in one go.

## 2
**Closed form** means a solution you can write as a finite formula using ordinary operations. For linear regression with squared error ([[fitting]]), the best weights are given by the **normal equation**:

$$w = (X^\top X)^{-1} X^\top y$$

Here $X$ is a table with one row per example and one column per feature, plus a column of ones for the intercept ([[matrix]]). The vector $y$ holds the answers, and $w$ is the set of weights.

**Why it works.** The squared error is a smooth bowl with one lowest point ([[convexity]]). At the lowest point the slope in every direction is zero ([[gradient]]). Setting the slope to zero gives equations you can solve directly with an [[inverse]].

**A picture of what it does.** The best prediction is the closest point to $y$ among all the predictions the features can make. That is a [[projection]]: drop $y$ straight down onto the space spanned by the columns of $X$, and the weights say how to build that point from the columns. The leftover error is at a right angle to that space.

**Where you meet it.** In spreadsheet trend lines, in statistics packages, and in the first model in many data science projects. It is also the base case against which [[gradient-descent]] is compared.

**What it is not.** Most models have no closed form. Neural networks, logistic regression and trees are all fitted by searching or by greedy steps.

**How to think about it.** Treat the closed form as a free check. If a model is linear and the data is small enough, solve it directly. If you must search instead, you should be able to say why. It also shows what a search is aiming at: [[gradient-descent]] on this problem walks to the same point the formula reaches in one jump.

?? What kind of models have a closed-form solution in this idea?
- Every neural network.
- *Linear regression with squared error.
- Decision trees.
- Any model with more than ten features.
>> The squared error is a single smooth bowl, so setting the slope to zero can be solved directly.

## 3
**Fitting a line by hand.** Three points: $(1, 2)$, $(2, 3)$, $(3, 5)$. We want $y = a + bx$.

Build the table $X$ with a column of ones and a column of $x$ values, and the vector $y$:

$$X = \begin{pmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{pmatrix}, \qquad y = \begin{pmatrix} 2 \\ 3 \\ 5 \end{pmatrix}$$

**Step 1.** $X^\top X = \begin{pmatrix} 3 & 6 \\ 6 & 14 \end{pmatrix}$ and $X^\top y = \begin{pmatrix} 2+3+5 \\ 2+6+15 \end{pmatrix} = \begin{pmatrix} 10 \\ 23 \end{pmatrix}$.

**Step 2.** The determinant is $3 \times 14 - 6 \times 6 = 6$. The inverse of a 2 by 2 matrix swaps the diagonal, flips the signs of the other two entries and divides by the determinant:

$$(X^\top X)^{-1} = \frac{1}{6}\begin{pmatrix} 14 & -6 \\ -6 & 3 \end{pmatrix}$$

**Step 3.** Multiply:

$$w = \frac{1}{6}\begin{pmatrix} 14 \times 10 - 6 \times 23 \\ -6 \times 10 + 3 \times 23 \end{pmatrix} = \frac{1}{6}\begin{pmatrix} 2 \\ 9 \end{pmatrix} = \begin{pmatrix} 0.33 \\ 1.5 \end{pmatrix}$$

So the line is $y = 0.33 + 1.5x$.

**Check it.** Predictions are 1.83, 3.33 and 4.83. Errors (actual minus predicted) are $+0.17$, $-0.33$, $+0.17$. They add up to zero, and the errors weighted by $x$ also add up to zero: $0.17 - 0.67 + 0.5 = 0$. That is exactly the right-angle condition: the leftover error is at right angles to each column of $X$.

**Cost.** Forming $X^\top X$ takes about $n d^2$ steps for $n$ examples and $d$ features, and inverting it about $d^3$. With 1,000 features, $d^3$ is a billion operations, still fine; with a million features, impossible. That is when you switch to searching.

?? In the worked example, what is the fitted slope?
- 0.33
- *1.5
- 2
- 6
>> The second entry of w is the weight on x, which came out as 9/6 = 1.5.

## 4
```python
import numpy as np

X = np.column_stack([np.ones(3), [1, 2, 3]])
y = np.array([2.0, 3.0, 5.0])

# Textbook form (fine to learn from, avoid in practice)
w_normal = np.linalg.inv(X.T @ X) @ X.T @ y

# Better: solve the system, no explicit inverse
w_solve = np.linalg.solve(X.T @ X, X.T @ y)

# Best default: least squares via a stable factorisation
w_lstsq, *_ = np.linalg.lstsq(X, y, rcond=None)
print(w_normal, w_solve, w_lstsq)       # all about [0.333, 1.5]
```

**Why not invert.** Forming $X^\top X$ squares the condition number, which measures how sensitive the answer is to small changes ([[svd]]). If two features are nearly copies of each other, the matrix is almost singular and the weights become huge and unstable. Library routines instead use a QR or SVD factorisation of $X$ itself, which keeps the precision. In scikit-learn, `LinearRegression` uses SciPy's least-squares solver, and statsmodels offers `OLS` with standard errors.

**Ridge has a closed form too.** Adding a penalty gives $w = (X^\top X + \lambda I)^{-1} X^\top y$. The extra $\lambda I$ makes the matrix safely invertible, which is a big part of why ridge is popular ([[l1-l2]]). The L1 penalty does not have a closed form.

| Situation | Choose |
|---|---|
| Up to a few thousand features, data fits in memory | Closed form (via `lstsq`) |
| Millions of examples | Accumulate $X^\top X$ in batches, or use [[sgd]] |
| Millions of features | Iterative methods such as conjugate gradient, or [[gradient-descent]] |
| Features nearly duplicate | Ridge, or drop features |
| Non-linear model | No closed form: search |

**Debugging habits.** Check the condition number (`np.linalg.cond(X)`); inspect residuals; and compare against a quick gradient-descent fit to confirm you get the same weights.

?? Why do numerical libraries avoid computing the explicit inverse of X-transpose-X?
- Because inverses do not exist.
- *Forming it squares the condition number, so nearly duplicate features cause unstable results; factorising X directly is more accurate.
- Because it is slower than gradient descent in every case.
- Because it gives different weights.
>> A stable factorisation reaches the same answer without squaring the sensitivity.

## 5
**History.** Legendre published least squares in 1805, and Gauss claimed to have used it since 1795 and published his own account in 1809, together with the link to the normal distribution of errors, which gave the method a probabilistic reason: with Gaussian noise, least squares is maximum likelihood ([[mle]]).

**Modern numerical linear algebra.** The standard reference for stable solvers is Golub and Van Loan's *Matrix Computations*. For very large problems, randomised methods compress $X$ into a much smaller sketch first. Halko, Martinsson and Tropp (2011) laid out how random projections can give fast, accurate low-rank approximations, and sketching ideas are now used to speed up regression with huge numbers of rows.

**A link to deep learning.** Belkin, Hsu, Ma and Mandal (2019) studied models with more parameters than examples, where infinitely many weight settings fit the data exactly. Among these, the closed-form "minimum-norm" solution has a clean formula, and test error can fall again after rising, the "double descent" curve ([[double-descent]]). Gradient descent started from zero on such a problem lands on that same minimum-norm answer, which is one reason closed forms help us understand what networks do. In the limit of very wide networks, training behaves like kernel regression, which also has a closed form.

**Closed forms elsewhere.** Gaussian processes and kernel ridge regression have closed-form fits too, and their cost grows with the cube of the number of examples, which limits them to moderate data ([[gaussian-processes]]).

Open: how far closed-form thinking explains large networks, and how to get exact answers cheaply when both the number of examples and features are enormous.

?? What do Belkin and colleagues' (2019) double-descent results suggest about overparameterised models?
- Test error always rises as models grow.
- *Test error can fall again after rising once models have more parameters than examples, and minimum-norm solutions help explain why.
- Closed forms never apply.
- Bigger models always need regularisation.
>> The error curve has a second descent beyond the point where the model first fits the data exactly.

@@ cart
say: CART grows a decision tree by picking, at every step, the question that best separates the groups, repeating until the pieces are pure or small, and then pruning back what only fits noise.
mixup: A decision tree is not found by thinking of sensible questions in advance. Each question is chosen greedily by the algorithm, one step at a time, which makes trees fast to build but means an unpruned tree will happily memorise noise.
real: CART stands for Classification and Regression Trees, the 1984 book by Leo Breiman, Jerome Friedman, Richard Olshen and Charles Stone. It opens with a medical example: a study at the University of California, San Diego, of patients admitted after a heart attack, where a tree built from a few simple measurements was used to flag the patients at high risk of dying. The book set out the method most decision-tree software still follows.

## 1
Play twenty questions. You think of an animal; your friend asks, "Does it have four legs?" The best first question is the one that splits the possibilities roughly in half, not "Is it a hamster?".

A **decision tree** plays the same game with data. To decide whether a payment is fraud, it asks a yes/no question about it, such as "Is the amount over 500?" Depending on the answer, it asks another, and another, until it reaches an answer.

But who writes the questions? The computer does, by trying them all. It looks at every question it could ask, picks the one that best sorts frauds from good payments, splits the data into two groups, and then repeats the process inside each group.

It stops when the groups are clean or too small. Then it trims the branches that only exist to explain a few odd cases. That whole process, grow then trim, is called **CART**.

?? How does the computer choose the first question of a tree?
- It asks a human.
- *It tries every possible question and keeps the one that separates the groups best.
- It picks one at random and never changes it.
- It always asks about the largest number.
>> The best question is the one that leaves the cleanest groups.

## 2
**CART** builds a binary tree: every internal node asks one question about one feature, with two outcomes ([[trees]]). The recipe:

1. **Start** with all the training data in one node.
2. **Try every split**: for each feature, and for each possible cut point, work out how clean the two resulting groups would be, using a split criterion such as Gini impurity ([[split-criteria]]).
3. **Take the best split** and divide the data.
4. **Repeat** inside each new node, until a stopping rule is met: pure nodes, too few examples, or a maximum depth.
5. **Prune**: cut back branches that do not earn their keep on fresh data.
6. **Predict**: a new example follows the questions down to a leaf. For classification, the leaf returns the most common class; for regression, the average value of the examples there.

**Why greedy.** Finding the single best tree is extremely hard, so CART picks the best split for each node alone and never goes back. It is not guaranteed to find the best tree overall, but it is fast and usually good.

**Why prune.** Left to grow, a tree keeps splitting until every leaf is pure, which means it has memorised the training set ([[overfitting]]). Pruning shrinks it to a size that generalises.

**Where you meet it.** Most tree-based models in industry use CART-style trees, singly, in [[random-forests]], or inside [[boosting]]. Trees are also easy to read and explain, one of their main attractions.

**What it is not.** It is not the only tree algorithm: ID3 and C4.5 (Quinlan) are relatives that can make more than two branches. CART always splits in two.

**How to think about it.** A tree is a staircase of questions. Each step uses the data it has left, which is why trees handle mixed types of feature, need no scaling and cope with interactions, and also why a tiny change in the data can change the whole tree. That instability is exactly what [[bagging]] and forests exploit.

?? Why does CART prune a fully grown tree?
- To make training faster.
- *Because an unpruned tree memorises noise in the training data and does worse on new data.
- Because trees must have exactly two leaves.
- Because pruning increases accuracy on the training set.
>> Pruning trades a little training fit for better performance on unseen data.

## 3
**One split, worked by hand.** Gini impurity of a group is $1 - \sum_k p_k^2$, where $p_k$ is the share of class $k$. It is 0 for a pure group and 0.5 for an even two-class mix.

Eight payments: 4 fraud, 4 good. Gini of the whole node: $1 - (0.5^2 + 0.5^2) = 0.5$.

**Candidate split A: "amount over 500?"**

- Yes: 3 payments, all fraud. Gini $= 0$.
- No: 5 payments, 1 fraud and 4 good. Gini $= 1 - (0.2^2 + 0.8^2) = 0.32$.

Weighted impurity: $\tfrac{3}{8} \times 0 + \tfrac{5}{8} \times 0.32 = 0.20$. Gain: $0.5 - 0.20 = 0.30$.

**Candidate split B: "foreign card?"**

- Yes: 4 payments, 2 fraud and 2 good. Gini $= 0.5$.
- No: 4 payments, 2 fraud and 2 good. Gini $= 0.5$.

Weighted impurity: $0.5$. Gain: $0$. This question tells you nothing, so CART picks A.

Then it repeats inside the "No" group of 5 payments.

**Pruning, by hand.** CART prunes with a cost for size: score $= \text{error} + \alpha \times \text{number of leaves}$. Suppose a branch, collapsed to a single leaf, would make 0.14 of its training cases wrong, while as a subtree of 3 leaves it makes 0.10 wrong. Keeping it saves $0.04$ in error but adds $3 - 1 = 2$ leaves, so each extra leaf buys $0.04 / 2 = 0.02$. If $\alpha > 0.02$, collapse the branch; if less, keep it. CART computes this number for every branch, prunes the weakest first, and uses held-out data or cross-validation to choose $\alpha$ ([[cross-validation]]).

?? In the worked example, why does CART choose "amount over 500?" over "foreign card?"
- It has a shorter name.
- *Its split reduces impurity from 0.5 to 0.20, while the other leaves it at 0.5.
- It splits the data into equal halves.
- It uses more features.
>> The weighted Gini after split A is 0.20, a gain of 0.30; split B gains nothing.

## 4
```python
from sklearn.tree import DecisionTreeClassifier, export_text

tree = DecisionTreeClassifier(
    criterion="gini",
    max_depth=6,
    min_samples_leaf=20,     # no leaf with fewer than 20 examples
    ccp_alpha=0.001,         # cost-complexity pruning strength
    class_weight="balanced", # helps with rare fraud
    random_state=0,
).fit(X_train, y_train)
print(export_text(tree, feature_names=list(X_train.columns)))

# Choose the pruning strength by validation
path = DecisionTreeClassifier(random_state=0).cost_complexity_pruning_path(X_train, y_train)
alphas = path.ccp_alphas          # try each, keep the best on validation data
```

**How the search runs.** For each feature, sort the values once; then scan the possible cut points left to right, updating class counts as you go, so each feature costs about $n \log n$ per node. Trees grow level by level over the data, which makes the whole procedure fast even on millions of rows.

**Settings that matter.**

- `max_depth`, `min_samples_leaf`, `min_samples_split`: the main brakes on size.
- `ccp_alpha`: cost-complexity pruning, CART's own method.
- `class_weight`: for [[imbalance]], so rare classes count enough.
- Criterion: Gini or entropy ([[information-gain]]) usually give similar trees; for regression, squared error.

**Strengths and weaknesses.**

| Strength | Weakness |
|---|---|
| Handles numbers and categories, no scaling | Unstable: small data changes alter the tree |
| Learns interactions automatically | Cuts parallel to the axes, so diagonal boundaries need many splits |
| Readable, easy to explain | A single tree is usually less accurate than an ensemble |
| Fast to train and predict | Greedy, so not the best possible tree |

**Debugging.** Print the tree; check that the top splits are sensible and not driven by an ID or leaked column ([[leakage]]); compare training and validation score as depth grows ([[learning-curves]]). In practice, single trees are mostly used when explanation matters; for accuracy, teams use forests and boosted trees (XGBoost by Chen and Guestrin, 2016; LightGBM by Ke and colleagues, 2017), which are built from CART-style trees.

?? Which setting is CART's own method for pruning a tree?
- max_depth
- class_weight
- *ccp_alpha, the cost-complexity pruning strength
- random_state
>> Cost-complexity pruning, controlled by alpha, trades tree size against training error.

## 5
**Origins.** Breiman, Friedman, Olshen and Stone (1984) set out the whole recipe: binary splits, Gini impurity, growing a large tree and pruning it with a size penalty, and choosing the pruning level with held-out data. Quinlan's ID3 (1986) and C4.5 (1993) were developed alongside it in the machine-learning community. Breiman later turned the weakness of single trees into a strength with bagging (1996) and random forests (2001).

**Do trees still win on tables?** Grinsztajn, Oyallon and Varoquaux (2022) compared tree-based models and neural networks on many medium-sized tabular data sets and found trees ahead, giving reasons such as that tree models cope better with uninformative features and with non-smooth targets. Shwartz-Ziv and Armon (2022) reached a similar view, though they noted that mixing the two could help. More recently, Hollmann and colleagues (2025) presented TabPFN, a transformer pretrained on a huge number of synthetic tables, which in their tests beat tuned tree ensembles on small data sets. Whether such models will take over tabular data is open ([[transformer]]).

**Better trees.** Because greedy trees are not the best possible, some work searches for optimal trees directly. Bertsimas and Dunn (2017) used mixed-integer optimisation to find optimal classification trees, with gains on small problems at far higher cost.

**Explanation.** Trees look easy to read, but a deep or boosted tree is not ([[explain-predictions]]). Rudin (2019) argued that for high-stakes decisions one should use models that are interpretable by design, and sparse trees are a leading example.

Open: when tabular foundation models will beat tree ensembles at scale, and how to get both the accuracy of ensembles and the readability of a single tree.

?? What did Grinsztajn, Oyallon and Varoquaux (2022) find?
- Neural networks always beat trees on tables.
- *On many typical medium-sized tabular data sets, tree-based models still outperformed deep learning.
- Trees cannot handle categories.
- Trees cannot be pruned.
>> They compared both families across many data sets and found trees ahead, with reasons for why.

@@ bagging
say: Bagging trains many models on different random resamples of the data and averages them, which cancels out much of the noise that makes a single model unstable.
mixup: Bagging does not make a weak model smarter; it makes an unstable model steadier. It reduces variance, not bias, so averaging many copies of a model that is wrong in the same way leaves it wrong in the same way.
real: Leo Breiman introduced bagging, short for bootstrap aggregating, in a 1996 paper, building on Bradley Efron's bootstrap of 1979. He showed that averaging models trained on resampled copies of the same data improved the accuracy of unstable methods such as decision trees, and the idea became the engine of random forests.

## 1
Ask one friend to guess how many sweets are in a jar, and the guess could be far off. Ask fifty friends and average their guesses, and the answer is usually surprisingly close. Each person errs in a different direction, and the errors cancel.

Bagging uses the same trick with models. You only have one set of data, so you make many slightly different versions of it. Draw a fresh sample from the data, allowing the same example to be picked more than once, train a model, and repeat, say, a hundred times. Each model has seen a slightly different picture of the world, so each makes slightly different mistakes.

Then you let them vote, or average their answers. The wobbles cancel and the steady signal remains. This is **bagging**.

?? Why does averaging many models help?
- Each model becomes more accurate on its own.
- *Their individual errors point in different directions, so averaging cancels much of the noise.
- It makes the data larger.
- It removes the need for training.
>> The models disagree in random ways, and the average smooths the disagreement away.

## 2
**Bagging** (bootstrap aggregating) has two steps:

1. **Bootstrap**: make $B$ new training sets, each by drawing $n$ examples from your $n$ with replacement. Some examples appear twice or more, and some not at all.
2. **Aggregate**: train one model on each, then combine them: average for regression, majority vote for classification.

This is an [[ensembles|ensemble]] built by resampling.

**What it fixes.** Some models are **unstable**: a small change in the data produces a very different model. Deep decision trees are the classic case ([[cart]]). Each tree has low bias but high variance, and averaging reduces variance ([[bias-variance]]). Stable models, such as a straight-line fit, barely change when you resample, so bagging them gains almost nothing.

**A free test set.** Each bootstrap sample leaves out about a third of the examples. Those "out-of-bag" examples can be used to check the model that never saw them, so you get an honest accuracy estimate without setting data aside ([[validation-set]]).

**Where you meet it.** Random forests are bagged trees with an extra twist ([[random-forests]]). Bagging is also used to estimate uncertainty cheaply, by seeing how much the models disagree ([[uncertainty]]).

**What it is not.** It is not [[boosting]]: bagging trains models independently, in parallel, on resampled data; boosting trains them one after another, each focused on the last one's mistakes. And it is not just "use more data": it creates variety from the data you already have, with no new information.

**How to think about it.** The average of many noisy but unbiased guesses is a better guess. Bagging manufactures the many guesses by shaking the data. Like cross-validation, it relies on resampling ([[bootstrap]]), but it keeps the models instead of throwing them away.

?? What is the difference between bagging and boosting?
- Bagging uses more data.
- *Bagging trains models independently on resamples and averages them; boosting trains them in sequence, each correcting the last.
- Boosting averages and bagging votes.
- They are the same method.
>> Independent models cancel noise; sequential models correct errors.

## 3
**A bootstrap sample by hand.** Five examples, numbered 1 to 5. Draw five times with replacement (the draws might be 2, 2, 5, 1, 4). The sample contains 1, 2, 2, 4, 5. Example 3 never appeared, so it is out of bag.

**How many are left out?** Each draw misses a given example with probability $1 - 1/n$. After $n$ draws, the chance it is never picked is

$$\left(1 - \frac{1}{n}\right)^n \to e^{-1} \approx 0.368$$

So each bootstrap sample holds about 63.2 per cent of the distinct examples, and about 36.8 per cent are out of bag. For $n = 1{,}000$ the exact figure is $0.368$.

**Averaging by hand.** Three trees predict a house price: 300, 340 and 320 (thousands). The bagged answer is $(300 + 340 + 320)/3 = 320$.

**Why variance falls.** Suppose each model has variance $\sigma^2$ and any two of them are correlated by $\rho$. The variance of the average of $B$ models is

$$\rho \sigma^2 + \frac{1 - \rho}{B}\,\sigma^2$$

With $\sigma^2 = 1$ and $\rho = 0.3$:

| $B$ | Variance of the average |
|---|---|
| 1 | 1.00 |
| 10 | $0.3 + 0.7/10 = 0.37$ |
| 100 | $0.3 + 0.7/100 = 0.307$ |

More models help, with diminishing returns, and the floor is $\rho \sigma^2$. That floor is why it pays to make the models less alike: random forests lower $\rho$ by also choosing random subsets of features at each split.

?? In the variance formula, what limits how far adding more models can reduce variance?
- The number of features.
- *The correlation between the models: the term ρσ² never shrinks as B grows.
- The size of the data set.
- The learning rate.
>> If the models make correlated errors, averaging cannot cancel those errors.

## 4
```python
from sklearn.ensemble import BaggingClassifier
from sklearn.tree import DecisionTreeClassifier

bag = BaggingClassifier(
    estimator=DecisionTreeClassifier(),   # unpruned trees: low bias, high variance
    n_estimators=200,
    max_samples=1.0,        # each bootstrap sample has n examples
    bootstrap=True,         # draw with replacement
    oob_score=True,         # score each example using only models that did not see it
    n_jobs=-1,              # models are independent, so train in parallel
    random_state=0,
).fit(X_train, y_train)
print(bag.oob_score_)
```

**Practical points.**

- **Base model**: choose something flexible and unstable. Deep trees are the usual choice. For stable models, there is little to gain.
- **Number of models**: error usually flattens by 100 to 500 trees. More never hurts accuracy but costs time and memory at prediction.
- **Subsampling without replacement** (pasting), or using fewer rows per model, is faster and sometimes just as good.
- **Parallel**: every model is independent, so training splits across cores or machines easily.
- **Cost**: prediction needs every model, so latency and memory scale with $B$. Distillation can compress the ensemble into one model afterwards ([[distillation]]).
- **Out-of-bag error** is a good guide for tuning, but with strongly imbalanced data check that the rare class appears in each sample ([[imbalance]]).
- **Interpretability** drops: you can no longer read a single tree. Use importance measures and attributions instead ([[explain-predictions]]).

**Failure modes.** If the data has a systematic bias (say, labels from a flawed process), all models share it, and bagging keeps it. If rows are not independent, such as many records per customer, a bootstrap that ignores groups leaks information between the "in" and "out of bag" parts, and the out-of-bag score looks too good ([[leakage]]).

?? Why is the out-of-bag score a fair estimate of accuracy?
- It uses the training examples.
- *Each example is scored only by models that did not see it in their bootstrap sample.
- It uses a separate test file.
- It is always lower than real accuracy.
>> The scoring models never trained on the example being scored, as with a held-out set.

## 5
**Origins.** Efron (1979) introduced the bootstrap as a way to estimate how much a statistic would vary. Breiman (1996) applied resampling to learning itself, and later (2001) added random feature selection to make random forests. Bühlmann and Yu (2002) analysed why bagging helps, showing that it smooths out the sharp, unstable decisions of methods like trees, which is where the variance comes from.

**Uncertainty.** Wager, Hastie and Efron (2014) developed ways to estimate the sampling error of a random forest's predictions using the same resampled models, giving confidence intervals without extra training. Lakshminarayanan, Pritzel and Blundell (2017) trained ensembles of neural networks, differing only in random starting weights, and used their disagreement as a measure of uncertainty. In their tests, bootstrapping the data did not help beyond the random initialisation, which suggests that for deep networks the variety comes from the training path and not the data sample.

**Bootstrapped learning in reinforcement learning.** Osband and colleagues (2016) used several networks trained on different bootstrapped views of experience to guide exploration, so that an agent tries things the ensemble disagrees about ([[reinforcement]]).

**Large models.** Ensembling several huge networks is too costly for most uses. Alternatives: average weights of related models ([[model-merging]]), sample multiple answers and vote (self-consistency), or use a cheap approximation to ensembles.

Open: how to get ensemble-quality uncertainty from a single large model, and how much diversity among members is useful.

?? What did Lakshminarayanan and colleagues (2017) find about ensembles of neural networks?
- Bootstrapping was always required.
- *Random starting weights gave enough diversity, and the ensemble's disagreement worked as an uncertainty estimate.
- Ensembles cannot estimate uncertainty.
- Ensembles only work for trees.
>> The variety that matters for deep networks can come from random initialisation, with no resampling.

@@ grid-search
say: Hyperparameter search tries many combinations of settings, either every point on a grid or random picks, and random search is often the better use of the same budget.
mixup: A grid looks thorough, but it is not. With a grid, each setting is tried at only a few distinct values, so if one setting matters much more than the others, most of your runs are wasted repeating the same value of it.
real: Bergstra and Bengio (2012) compared grid search and random search for tuning neural networks on several data sets. Random search found models as good as or better than grid search in a fraction of the computing time, because on any given data set only a few of the settings turned out to matter, and random trials try many more different values of each one.

## 1
Imagine tuning an old radio. It has two knobs: one for the station and one for the volume. You want the clearest sound.

One way is to make a chart: try the station knob at five positions and the volume knob at five positions, all 25 combinations. That is a **grid search**. It is tidy and complete.

But what if the station knob changes everything and the volume barely matters? In your 25 tries the station knob was only at five different positions, and you repeated each one five times with different volumes that hardly changed anything.

The other way is to turn both knobs to random positions 25 times. Now the station knob has been tried in 25 different places. That is **random search**, and it often finds a better setting for the same effort.

?? Why can random search beat a grid when only one setting matters much?
- Random numbers are luckier.
- *Each random try uses a new value of the important setting, whereas a grid repeats the same few values.
- It tries fewer combinations.
- A grid cannot try the important setting.
>> With 25 random tries you test 25 different values of the setting that matters, instead of 5.

## 2
A model has two kinds of numbers. **Parameters** are learned from data. **Hyperparameters** are the settings you choose before training, such as tree depth, learning rate or penalty strength ([[hyperparameters]]). No formula gives their best values, so you try some and measure each on held-out data ([[validation-set]], [[cross-validation]]).

**Grid search**: list a few values for each hyperparameter and try every combination.

**Random search**: define a range or distribution for each hyperparameter, and draw combinations at random.

**The problem with grids.** The number of runs multiplies with each new hyperparameter. Four settings with five values each is $5^4 = 625$ runs, and with 5-fold cross-validation, 3,125 model fits. Add a fifth setting and the cost multiplies by five again.

**Why random works.** Usually a few settings matter and most do not, and which ones matter depends on the data. A grid spends its budget uniformly across all settings. Random search spends it on whichever dimension turns out to matter.

**Where you meet it.** Tuning forests, boosted trees, support vector machines and small neural networks. It is often the first thing teams do, and a good baseline for anything smarter ([[bayes-opt]], [[sweeps]]).

**What it is not.** It is not training, and it does not learn from earlier trials: each try is independent. Search methods that use earlier results to choose the next try are [[bayes-opt|Bayesian optimisation]] and its relatives.

**How to think about it.** Searching is spending a budget of trials. The question is how to spread them. Random search spreads them evenly in the space that matters; grid search spreads them evenly in a space where most of the dimensions do not matter. The tuned model is only as honest as the held-out data: the more you try, the more you risk fitting the validation set itself ([[overfitting]]).

?? What is a hyperparameter?
- A number learned from the data during training.
- *A setting chosen before training, such as tree depth or learning rate.
- A very large parameter.
- The model's final accuracy.
>> Parameters are learned; hyperparameters are set by you and tuned by trying.

## 3
**Nine trials, two ways.** Two settings, the learning rate and the penalty strength. Suppose only the learning rate matters.

- **Grid, 3 × 3:** learning rate values {0.001, 0.01, 0.1}, penalty values {0.1, 1, 10}. Nine runs, but only **three** different learning rates, each tried three times.
- **Random, 9 trials:** nine runs, with **nine** different learning rates.

If the best learning rate is somewhere around 0.03, the grid never tries it, and random search has a good chance of landing close.

**How many random trials do you need?** If the best 5 per cent of settings are "good enough", each random trial lands in that region with probability 0.05. The chance that at least one of $n$ trials does is $1 - 0.95^n$.

| Trials | Chance of at least one trial in the best 5% |
|---|---|
| 14 | $1 - 0.95^{14} \approx 0.51$ |
| 30 | $1 - 0.95^{30} \approx 0.79$ |
| 60 | $1 - 0.95^{60} \approx 0.95$ |

So 60 random trials give about a 95 per cent chance of getting into the top 5 per cent, however many hyperparameters there are. A grid has no such guarantee, and its cost grows with every new setting.

**Choose the scale.** Learning rates and penalties span orders of magnitude, so draw them on a log scale: sample $\log_{10}(\text{lr})$ uniformly between $-5$ and $-1$. Draw something like tree depth on a plain integer scale.

**Budget in the bank:** 60 trials × 5 folds × 2 minutes per fit = 600 minutes of compute, or 10 hours on one core and about 10 minutes on 60.

?? About how many random trials give a 95% chance of at least one landing in the best 5% of settings?
- 5
- 20
- *About 60
- 1,000
>> 1 - 0.95^60 is about 0.95.

## 4
```python
from scipy.stats import loguniform, randint
from sklearn.model_selection import RandomizedSearchCV, GridSearchCV
from sklearn.ensemble import GradientBoostingClassifier

space = {
    "learning_rate": loguniform(1e-3, 3e-1),
    "n_estimators": randint(100, 600),
    "max_depth": randint(2, 7),
    "subsample": [0.6, 0.8, 1.0],
}
search = RandomizedSearchCV(
    GradientBoostingClassifier(random_state=0), space,
    n_iter=60, scoring="average_precision", cv=5, n_jobs=-1, random_state=0,
).fit(X_train, y_train)
print(search.best_params_, search.best_score_)
```

**Habits that save you.**

- **Search coarse, then fine.** First run wide ranges with random search; then zoom in around the good region and search again.
- **Keep a final test set** that the search never touches ([[test-set]]). The best score found by search is optimistically biased, because you picked the maximum of many noisy scores. Cawley and Talbot (2010) showed how such selection bias can make a tuned model look better than it is, and recommended nested cross-validation.
- **Fix the seed and record every trial** ([[experiment-tracking]], [[reproducible]]).
- **Use early stopping** inside each trial for iterative models ([[early-stopping]]).
- **Start cheap**: evaluate trials on a subset of the data or a few epochs, and give the survivors more. Successive halving and Hyperband (Li and colleagues, 2018) do this automatically; scikit-learn offers `HalvingRandomSearchCV`.
- **Parallelise**: trials are independent, so they split across cores or machines with tools such as Optuna, Ray Tune or a cluster scheduler ([[sweeps]]).

**When grids are fine.** One or two settings that are cheap to run, or when you want a full picture to plot, such as how error changes with penalty strength.

| Method | Uses past results? | Best for |
|---|---|---|
| Grid | no | 1 to 2 settings, cheap runs |
| Random | no | most first tuning jobs |
| Successive halving / Hyperband | partly (drops weak trials) | expensive training with early signals |
| Bayesian optimisation | yes | very expensive trials, few settings |

?? Why should you keep a final test set that the search never sees?
- To make the search faster.
- *The best validation score found by search is optimistically biased, so you need untouched data for an honest estimate.
- Because tests do not need data.
- To use more folds.
>> Picking the maximum of many noisy scores overstates how good the chosen model really is.

## 5
**Why random works.** Bergstra and Bengio (2012) explained the effect through "effective dimensionality": for each data set, only a few hyperparameters matter, but different ones for different data sets, so a fixed grid wastes trials. They recommended random search as the default and as the baseline any smarter method should beat.

**Smarter allocation.** Li, Jamieson, DeSalvo, Rostamizadeh and Talwalkar (2018) framed tuning as a game of how to share a limited budget across many candidate settings and proposed Hyperband, which starts many trials with a small budget and repeatedly gives more to the best ones. Jaderberg and colleagues (2017) introduced population-based training, which tunes hyperparameters during a single training run by copying good models and mutating their settings.

**Selection bias.** Cawley and Talbot (2010) showed that the choice of hyperparameters can overfit the validation data, and a thorough review by Bischl and colleagues (2023) sets out good practice, from nested validation to the choice of search methods.

**Huge models.** Tuning large language models by search is too costly. Yang and colleagues (2022), in the "Tensor Programs V" paper, showed that with a suitable way of scaling a network, settings tuned on a small model can transfer to a much larger one, so most of the search is done cheaply ([[scaling]]).

Open: how to tune when each trial costs weeks, and how to tell a setting that works from one that merely got lucky on one seed ([[determinism]]).

?? What did Yang and colleagues (2022) show with their "Tensor Programs V" paper?
- Hyperparameters do not matter in large models.
- *With the right scaling, hyperparameters tuned on a small model can transfer to a much larger one.
- Grid search is always best.
- Random search cannot be used on language models.
>> Tuning a small version first makes searching for very large models affordable.

@@ bayes-opt
say: Bayesian optimisation tunes expensive settings by building a model of how good each untried setting is likely to be, with uncertainty attached, and then trying the setting where a result would be most valuable.
mixup: Bayesian optimisation is not the same as Bayesian statistics in general, and it is not gradient descent. It treats the thing being tuned as a black box that can only be sampled, and it spends effort thinking about where to look next because each look is expensive.
real: In a 2018 report, Yutian Chen and colleagues at DeepMind described how Bayesian optimisation was used to tune the many settings of AlphaGo during its development. They reported that tuning the version of the program used before the 2016 match against Lee Sedol raised its win rate against its own previous version from 50 to 66.5 per cent in self-play games, and that this tuned version was the one used in the final match.

## 1
Imagine you are looking for the best spot to dig for water in a large field, and each hole takes a whole day. You cannot dig everywhere.

A sensible digger does not dig on a grid, and does not dig at random. After the first few holes, they form a picture: "Water seems closer near the river, drier near the road." Then they pick the next spot with two thoughts. One is "dig where I expect the best water". The other is "dig where I have no idea, because I may be missing something".

**Bayesian optimisation** does this for settings of a model. After each trial, it updates a picture of how good each setting is likely to be, including how unsure it is about it. Then it picks the next trial carefully, balancing known good areas against unknown ones.

It is worth the thinking when each trial is very expensive: hours of training, or a real experiment in a lab.

?? Why does Bayesian optimisation think hard about the next trial?
- Because it does not use any past results.
- *Each trial is expensive, so choosing well saves far more than the thinking costs.
- Because it likes mathematics.
- Because random choices are not allowed.
>> When one trial takes hours or days, a smart choice of the next one pays for itself.

## 2
**Bayesian optimisation** (BO) finds the best settings of a function you can only evaluate, not differentiate, when each evaluation is costly. In machine learning, the function is "validation score as a function of hyperparameters" ([[hyperparameters]]).

**Two ingredients.**

1. **A surrogate model**: a cheap statistical model of the expensive function, fitted to the trials so far. Its key feature is that it gives both a **prediction** and an **uncertainty** for every untried setting. The usual choice is a [[gaussian-processes|Gaussian process]].
2. **An acquisition function**: a score that turns "prediction and uncertainty" into "how much do I want to try this setting?". It balances **exploiting** settings that look good with **exploring** settings that are uncertain.

**The loop.**

1. Try a few starting settings (random or a grid).
2. Fit the surrogate to all results so far.
3. Pick the setting with the highest acquisition score.
4. Run it for real, add the result, and go back to step 2.

**Where you meet it.** Tuning costly models, experiment planning in labs, designing materials and chips, and tuning games and simulators.

**What it is not.** It is not [[grid-search]], which ignores past results. It is also not [[gradient-descent]]: it uses no gradients and is meant for few settings (say up to a dozen or so), not millions of weights.

**How to think about it.** BO puts a price on information. The acquisition function answers "what would I learn, and gain, from trying this?", which is the [[value-of-information]]: a setting that is predicted slightly worse but very uncertain can be worth more than one that is predicted slightly better and well understood. It is the "know what you don't know" version of search, and the surrogate is what makes that possible.

?? What two things does a Gaussian process surrogate give for every untried setting?
- A gradient and a loss.
- *A predicted score and how uncertain that prediction is.
- A name and a price.
- A random number and a seed.
>> The uncertainty is what lets the acquisition function value exploring.

## 3
**Choosing the next trial by hand.** You are tuning one setting. The best validation accuracy so far is $f^* = 0.79$. The surrogate gives two candidates:

| Candidate | Predicted mean $\mu$ | Uncertainty $\sigma$ |
|---|---|---|
| A (near good trials) | 0.80 | 0.01 |
| B (unexplored) | 0.78 | 0.05 |

**Rule 1: optimism (upper confidence bound).** Score $= \mu + 2\sigma$. A: $0.80 + 0.02 = 0.82$. B: $0.78 + 0.10 = 0.88$. B wins: its upside is bigger.

**Rule 2: expected improvement.** The expected amount by which a candidate beats the best so far is

$$\text{EI} = (\mu - f^*)\,\Phi(z) + \sigma\,\varphi(z), \qquad z = \frac{\mu - f^*}{\sigma}$$

where $\Phi$ and $\varphi$ are the standard normal's cumulative and bell-curve functions.

- A: $z = (0.80 - 0.79)/0.01 = 1$; $\Phi(1) = 0.841$, $\varphi(1) = 0.242$. $\text{EI} = 0.01 \times 0.841 + 0.01 \times 0.242 \approx 0.0108$.
- B: $z = (0.78 - 0.79)/0.05 = -0.2$; $\Phi(-0.2) = 0.421$, $\varphi(-0.2) = 0.391$. $\text{EI} = -0.01 \times 0.421 + 0.05 \times 0.391 \approx 0.0153$.

B again. Even though B is predicted to be worse, its large uncertainty gives it a better chance of a surprise. If B's uncertainty were 0.01 instead, it would lose.

After you run B and get a result, the surrogate shrinks its uncertainty around B, and the next round may favour A or a new area. That shift from exploring to exploiting happens by itself as uncertainty falls.

?? Why does candidate B win even though its predicted score is lower?
- Because it is cheaper to run.
- *Its much greater uncertainty gives it a larger chance of beating the best score so far.
- Because B has a longer name.
- Because the best score is zero.
>> Expected improvement rewards both a high prediction and high uncertainty.

## 4
```python
import optuna

def objective(trial):
    lr    = trial.suggest_float("learning_rate", 1e-4, 3e-1, log=True)
    depth = trial.suggest_int("max_depth", 2, 8)
    model = build_model(lr=lr, depth=depth)
    return cross_val_score(model, X, y, cv=3, scoring="average_precision").mean()

study = optuna.create_study(direction="maximize")   # default sampler: TPE
study.optimize(objective, n_trials=60)
print(study.best_params)
```

**Choices to know.**

- **Surrogate**: a Gaussian process is smooth and gives clean uncertainty, but costs about $n^3$ to fit in the number of trials $n$, so it suits hundreds, not thousands. Tree-based surrogates (SMAC, Hutter and colleagues, 2011) and the Tree-structured Parzen Estimator (TPE; Bergstra and colleagues, 2011), used by Optuna and Hyperopt, cope better with many settings and with categories.
- **Acquisition**: expected improvement is the standard; upper confidence bound is simpler.
- **Tools**: Optuna, BoTorch and Ax (from Meta), SMAC, Hyperopt, and Ray Tune integrations.
- **Parallel trials**: pick several points at once, for example by pretending pending trials returned their predicted value.
- **Early stopping of bad trials**: combine BO with pruning, as in BOHB (Falkner and colleagues, 2018).

**Failure modes.**

- **Noisy scores**: a lucky seed misleads the surrogate; model the noise or average over seeds ([[determinism]]).
- **Many settings**: beyond about 20, the surrogate struggles, and random search can win.
- **Odd search spaces**: conditional settings, such as "learning-rate decay only if the schedule is cosine", need tools that support them.
- **Bad ranges**: if the best value is outside your search range, BO cannot find it. Plot the results and check whether the best trials sit at an edge.

**Compare it to random search** at the same budget on your problem. For cheap models, random search is simpler and nearly as good ([[grid-search]]).

?? Why does a Gaussian-process surrogate suit hundreds of trials rather than thousands?
- It cannot store numbers above 100.
- *Fitting it costs about the cube of the number of trials.
- It needs gradients.
- It stops working after 10 trials.
>> Cubic growth in fitting cost makes very large numbers of trials slow.

## 5
**Origins.** Mockus and colleagues developed the idea in the 1970s. Jones, Schonlau and Welch (1998) proposed efficient global optimisation using Gaussian processes and expected improvement. Snoek, Larochelle and Adams (2012) made it a practical tool for tuning machine-learning models, with advice on how to handle costs and parallel trials. Shahriari and colleagues (2016) wrote a widely used review.

**Scaling up.** Standard BO struggles in high dimensions. Eriksson and colleagues (2019) proposed TuRBO, which fits local surrogates in trust regions that expand and shrink, and works better on problems with hundreds of settings.

**Self-driving labs.** Burger and colleagues (2020) built a mobile robot chemist that ran experiments for days, using a search algorithm to choose the next recipe, and found a better catalyst mixture. Shields and colleagues (2021) showed that BO could find good reaction conditions in chemistry with fewer experiments than human chemists planning by hand. In these settings each trial is a real experiment costing hours and materials, which is exactly where BO belongs ([[materials-discovery]], [[ai-for-science]]).

**Language models as optimisers.** Yang and colleagues (2023) tried using a language model itself as the optimiser, prompting it with past solutions and scores to propose better ones, an alternative to a Gaussian process for some problems ([[prompt-optimisation]]).

Open: reliable BO for many settings, for noisy and constrained experiments, and for choices that are structured, such as molecules or programs; and how best to combine human knowledge with the surrogate.

?? What is the point of self-driving labs using Bayesian optimisation?
- To avoid ever running experiments.
- *To choose each next experiment well, so fewer expensive experiments are needed to find a good result.
- To replace chemists with random guesses.
- To make experiments cheaper to describe.
>> Each experiment is costly, so picking the most informative one next saves time and materials.

@@ em
say: Expectation-maximisation fits a model with hidden pieces by alternating two steps: guess the hidden labels using the current model, then refit the model as if those guesses were true.
mixup: EM does not find the single best answer for certain. It climbs to the nearest good answer, so where you start matters, and its guesses for the hidden labels are soft probabilities, not hard decisions.
real: Dempster, Laird and Rubin published the general form of the EM algorithm in 1977, in the Journal of the Royal Statistical Society. Their paper pulled together many special cases that statisticians had been using separately, including methods for missing data and for mixtures, and showed that each round of the two steps never makes the fit to the data worse. It became one of the most cited papers in statistics.

## 1
Imagine a bag of coins that is a mix of two kinds: a fair coin and a coin that favours heads. Someone has flipped coins from the bag in batches of ten and written down only the number of heads in each batch, without saying which coin was used.

You face a chicken-and-egg problem. If you knew which coin made each batch, you could work out each coin's chance of heads easily. And if you knew each coin's chance of heads, you could guess which coin made each batch.

You know neither. So you cheat, in a clever way. Start with a rough guess about the two coins. Use it to make soft guesses about which coin made each batch: "probably the fair one, 80 per cent sure". Then, treating those soft guesses as real, work out better coin chances. Use those to improve the guesses. Repeat.

Each round improves the picture, and after a few rounds it settles. That back-and-forth is **expectation-maximisation**, or EM.

?? What problem does EM solve?
- Finding the largest number in a list.
- *Fitting a model when some information, such as which group each item belongs to, is hidden.
- Drawing a graph.
- Sorting data.
>> It alternates between guessing the hidden parts and refitting the model.

## 2
**Expectation-maximisation** is a method to fit a model by maximum likelihood ([[mle]]) when some variables are hidden ("latent") or some data is missing. Each round has two steps:

- **E-step (expectation)**: with the current model settings fixed, compute for each data point the probability of each hidden label. For a mixture, "how likely is it that this point came from cluster 1, versus cluster 2?" These probabilities are called **responsibilities**.
- **M-step (maximisation)**: with the responsibilities fixed, refit the model settings. Each point counts towards each cluster in proportion to its responsibility.

**The classic use** is fitting a [[gmm|mixture model]]: a bumpy distribution made by adding several bell curves. You see the points but not which curve produced each one.

**Other uses.** Filling in missing values ([[missing-values]]); training hidden Markov models, where the method is known as Baum-Welch ([[hmm]]); and topic models ([[topic-models]]).

**Why it works.** Each round is guaranteed not to lower the likelihood of the data. So the fit improves steadily until it stops improving.

**What it is not.**

- It is not [[k-means]], but k-means is closely related: k-means is the "hard" version, where each point is assigned fully to one cluster.
- It does not guarantee the best answer. It finds a local peak.
- It is not [[gradient-descent]], though it plays a similar role.

**How to think about it.** EM turns a hard problem with hidden pieces into two easy ones that take turns: filling in the blanks (given the model) and fitting the model (given the filled blanks). The pattern of "alternate between two things you cannot solve at once" is one of the most reused ideas in statistics, and it sits behind [[clustering]] with soft membership and, in a modern form, behind some generative models.

?? What are "responsibilities" in EM for a mixture?
- The weights of the neural network.
- *The probabilities that each data point came from each component.
- The number of clusters.
- The learning rates.
>> They are the soft guesses made in the E-step.

## 3
**One round by hand.** Four points on a line: $x = 1, 3, 5, 7$. Assume two bell curves with spread 1 and equal weight, whose centres we do not know. Start from a poor guess: centres at $\mu_1 = 0$ and $\mu_2 = 10$.

**E-step.** For each point, compare how well each curve explains it. The likelihood is proportional to $e^{-(x-\mu)^2/2}$, and the responsibility for curve 1 is its share of the total.

| $x$ | Distance$^2$ to 0 | Distance$^2$ to 10 | Responsibility for curve 1 |
|---|---|---|---|
| 1 | 1 | 81 | 1.00 |
| 3 | 9 | 49 | 1.00 |
| 5 | 25 | 25 | 0.50 |
| 7 | 49 | 9 | 0.00 |

(For $x = 3$ the exact value is $1/(1 + e^{-20}) \approx 1$.) The middle point at 5 is the same distance from both, so it splits 50:50.

**M-step.** Each centre becomes a weighted average of the points, with the responsibilities as weights.

$$\mu_1 = \frac{1\times1 + 1\times3 + 0.5\times5 + 0\times7}{1 + 1 + 0.5 + 0} = \frac{6.5}{2.5} = 2.6$$

$$\mu_2 = \frac{0\times1 + 0\times3 + 0.5\times5 + 1\times7}{0 + 0 + 0.5 + 1} = \frac{9.5}{1.5} \approx 6.33$$

The centres moved from 0 and 10 to 2.6 and 6.33 in one round. A second round gives about 2.17 and 6.06, and after a few more they settle close to 2.0 and 6.0, with the two left points on one curve and the two right points on the other.

**Why the guess matters.** If both curves started at the same place, they would stay identical forever, and EM would never separate them. In practice you start from several random positions, or from the result of k-means, and keep the run with the highest likelihood.

**Compare with k-means.** K-means would give point 5 to one cluster entirely; EM lets it belong half to each, which shows the uncertainty.

?? In the E-step table, why does the point x = 5 get responsibility 0.50?
- It is the largest number.
- *It is exactly the same distance from both centres, so each curve explains it equally well.
- It is an outlier.
- It was removed from the data.
>> Equal distance gives equal likelihood, so the share splits evenly.

## 4
```python
import numpy as np
from scipy.stats import norm

def em_gmm_1d(x, k=2, iters=100, seed=0):
    rng = np.random.default_rng(seed)
    mu  = rng.choice(x, k, replace=False)       # initial centres
    sd  = np.full(k, x.std())
    pi  = np.full(k, 1 / k)
    for _ in range(iters):
        # E-step: responsibilities, shape (n, k)
        dens = np.stack([pi[j] * norm.pdf(x, mu[j], sd[j]) for j in range(k)], axis=1)
        r = dens / dens.sum(axis=1, keepdims=True)
        # M-step: weighted refits
        nk = r.sum(axis=0)
        mu = (r * x[:, None]).sum(axis=0) / nk
        sd = np.sqrt((r * (x[:, None] - mu) ** 2).sum(axis=0) / nk) + 1e-6
        pi = nk / len(x)
    return mu, sd, pi
```
In practice, use `sklearn.mixture.GaussianMixture`, which handles several dimensions and covariance types, does multiple restarts (`n_init`), and provides `bic()` for choosing the number of components.

**Practical points.**

- **Initialisation**: use several restarts, or start from k-means (the default in scikit-learn).
- **Convergence**: stop when the log-likelihood improves by less than a small tolerance.
- **Collapse**: a component can shrink onto a single point, so its spread goes to zero and its likelihood to infinity. Add a small floor to the spread, the `reg_covar` setting in scikit-learn.
- **Choosing the number of components**: fit several values of $k$ and compare BIC or held-out likelihood; more components always fit the training data better.
- **Speed**: each round costs about $n k d$ for $d$ dimensions with simple covariances, much more with full covariances; fine for large data, and mini-batch versions exist.
- **Missing data**: treat missing values as the hidden part; the E-step fills them in with expected values.

**Failure modes.** Local peaks (different starts, different answers), slow convergence when components overlap a lot, and the assumption that each cluster is bell-shaped, which real clusters often are not.

?? Why does a mixture component sometimes "collapse", and what is the fix?
- It runs out of memory; use a GPU.
- *It can shrink onto one point, giving infinite likelihood; adding a small floor to its spread prevents it.
- It becomes negative; use absolute values.
- It always happens; stop at one iteration.
>> A spread near zero makes the density at that single point huge, so the fit rewards the degenerate solution.

## 5
**Foundations.** Dempster, Laird and Rubin (1977) proved the likelihood never decreases under EM. Wu (1983) corrected gaps in the convergence argument, showing when it reaches a stationary point of the likelihood. Neal and Hinton (1998) gave the view that is most used today: EM is coordinate ascent on a lower bound on the log-likelihood, and the E-step need not be exact. That insight opened the way to partial and approximate E-steps and to variational methods ([[approx-inference]]).

**Theory, finally.** For a long time EM's practical success outran its theory. Balakrishnan, Wainwright and Yu (2017) gave conditions under which EM converges to the true parameters, with statistical guarantees. Daskalakis, Tzamos and Zampetakis (2017) showed that, for a mixture of two equal Gaussians, a small number of EM steps suffices to approach the right answer.

**EM in modern AI.** The variational autoencoder (Kingma and Welling, 2014) replaces the E-step with a neural network that guesses the hidden variables for each example, and trains both parts together on a lower bound of the same kind ([[vae]]). The wake-sleep algorithm (Hinton and colleagues, 1995) is an earlier relative. Diffusion models and other latent-variable models inherit the same split between hidden structure and fitted parameters ([[diffusion]], [[generative]]).

Open: how to avoid poor local answers in high dimensions, how to choose the number of components without trial and error, and how to get the benefits of EM when the hidden structure is too complex for an exact E-step.

?? What view of EM did Neal and Hinton (1998) give?
- EM is just random search.
- *EM is coordinate ascent on a lower bound of the log-likelihood, so the E-step can be done approximately.
- EM only works on missing data.
- EM needs labels.
>> This opened the way to approximate and variational versions that modern models use.

@@ online-learning
say: Online learning updates a model one example at a time as data arrives, so it can keep up with a world that changes.
mixup: Online learning is not about being on the internet, and it is not the same as retraining every night. It means the model changes after each example or small batch, which keeps it fresh but can also let it chase noise or forget the past.
real: In 2013 a team at Google described the system that predicts whether a user will click an ad ("Ad click prediction: a view from the trenches", McMahan and colleagues). The model was trained online on a huge stream of examples with very many sparse features, using an algorithm called FTRL-Proximal. They explained how they chose a separate learning rate for each feature, and why a method that saves memory and keeps the model sparse mattered at that scale.

## 1
Imagine a shopkeeper who keeps a rough idea in her head of how many loaves to bake each day. She doesn't wait until the end of the year to recalculate. Each evening she sees how many were left over, and nudges tomorrow's number up or down a little.

If the town gets busier, she notices within a week or two. She never looks at all her old records; she just keeps a running idea and adjusts it with each new day.

**Online learning** is that. A model sees one new example, checks how wrong its guess was, takes a small step to fix the mistake, and moves on. It never needs the whole history in memory, and it keeps learning for as long as data arrives.

This is how a system can stay fresh when tastes, prices or fraudsters change from day to day.

?? What is the main idea of online learning?
- Train once on all the data, then stop.
- *Update the model a little after each new example, so it keeps up as data arrives.
- Only learn from the internet.
- Never make mistakes.
>> Small steps after each example let the model follow a changing world.

## 2
**Online learning** is a way of training where the model sees examples in a stream, one at a time or in small groups, and updates after each. The usual rhythm is:

1. **Predict** for the new example.
2. **See the true answer** (it may arrive later).
3. **Compute the error**, and take one small step to reduce it ([[gradient-descent]]).
4. **Move on.** Throw the example away, or keep a short window of recent ones.

**Why use it.**

- **Data too big to load**: you only ever hold one example, or a small batch.
- **A changing world**: fraud patterns, news, prices and tastes drift ([[drift]]). A model that keeps updating follows them.
- **Fast feedback**: a click is known in seconds, and the model can learn from it in seconds.

**Where you meet it.** Ad and recommendation systems that update with each click ([[recommenders]]), spam filters, and fraud systems that must adapt as attackers change tactics.

**What it is not.** Batch training learns from the whole data set, many passes at a time. Retraining a batch model every night ([[retraining]]) is frequent, but is not online. Online learning is also not [[reinforcement|reinforcement learning]], where actions change what data comes next, though they often work together.

**The costs.**

- **Noise**: a single odd example can push the model the wrong way, so the step size must be small enough.
- **Forgetting**: updating on recent data can erase what was learned earlier.
- **Bad data poisons fast**: a faulty feed or an attack changes the live model immediately ([[poisoning]]).
- **Hard to reproduce**: the model depends on the order of the data.

**How to think about it.** One gradient step per example is the smallest unit of learning, and every training method is built from it. Online learning is what you get when you stop collecting steps into batches and let each one go straight into the model. It trades the stability of seeing everything for the speed of reacting at once. The same step is used inside [[sgd]], and the replay of old examples in [[experience-replay]] is one answer to forgetting.

?? Which is a reason to choose online learning?
- You want the model to never change.
- *The data keeps arriving and the world changes, so the model should keep up.
- You have exactly 100 examples.
- You want identical results on every run.
>> A model that updates as data arrives follows changes that a fixed model would miss.

## 3
**Online updates by hand.** A model predicts $\hat{y} = w x$. Start at $w = 0$. After each example, take one gradient step on the squared error $\tfrac12(\hat{y} - y)^2$. The gradient with respect to $w$ is $(\hat{y} - y)\,x$, and the step size is $\eta = 0.1$.

The true rule is $y = 3x$. Examples arrive as $(x, y)$:

| Example | $x$ | $y$ | Prediction $wx$ | Error $\hat y - y$ | Gradient | New $w$ |
|---|---|---|---|---|---|---|
| 1 | 2 | 6 | 0 | -6 | -12 | $0 + 1.2 = 1.20$ |
| 2 | 1 | 3 | 1.20 | -1.8 | -1.8 | $1.20 + 0.18 = 1.38$ |
| 3 | 3 | 9 | 4.14 | -4.86 | -14.58 | $1.38 + 1.458 = 2.84$ |
| 4 | 2 | 6 | 5.68 | -0.32 | -0.65 | $2.84 + 0.065 = 2.90$ |

The weight moves quickly towards 3, taking big steps when the error is big and small steps when it is small.

**Now the world changes.** Suppose the rule becomes $y = 4x$. With a fixed step size, $w$ will drift from 3 towards 4 within a few examples. If instead we had made the step size shrink towards zero over time, the model would settle and stop following the change.

**The step-size dilemma.** A big $\eta$ reacts fast but is jumpy and noisy. A small $\eta$ is smooth but slow to adapt. In a changing world you want a step size that does not fall to zero.

**Cost per update.** Each update costs about the number of features, no matter how much data came before. That is why it scales to streams of billions of examples.

?? Why might you keep the step size from shrinking all the way to zero in a changing world?
- To make the model larger.
- *A step size near zero stops the model from following changes in the data.
- To save memory.
- Because errors are always zero.
>> The model needs to keep adjusting when the pattern moves.

## 4
```python
from sklearn.linear_model import SGDClassifier
import numpy as np

clf = SGDClassifier(loss="log_loss", learning_rate="constant", eta0=0.01, alpha=1e-6)
classes = np.array([0, 1])

for X_batch, y_batch in stream_of_batches():       # e.g. from Kafka or a log
    if hasattr(clf, "coef_"):             # after the first update
        score_before = clf.score(X_batch, y_batch)  # "test then train": honest online metric
    clf.partial_fit(X_batch, y_batch, classes=classes)
```

**The honest way to evaluate** is "test then train" (also called prequential evaluation): score each example with the model as it stands, before learning from it. The running score then shows how the model performs on data it has never seen, over time.

**Tools.**

- **scikit-learn**: `partial_fit` on SGD models, naive Bayes and others.
- **River**: a Python library built for streaming learning, with online versions of trees, linear models and drift detectors.
- **Vowpal Wabbit**: a fast online learner used in industry.
- **FTRL-Proximal**: the method from Google's ad system, with per-feature learning rates and sparse weights.

**Failure modes and fixes.**

- **Order effects**: a long run of one class can bias the model; shuffle within windows or use balanced batches.
- **Label delay**: fraud labels may take weeks; update on what is known, and be careful not to train on "not fraud" when the truth is not yet in.
- **Feedback loops**: the model's decisions change the data it learns from ([[feedback-loops]]).
- **Guard rails**: clip updates, watch the metric over time, keep a frozen copy to roll back to ([[rollback]]), and validate incoming data before it trains the model ([[data-validation]]).
- **Forgetting**: mix in replayed old examples or use a small penalty for moving too far from earlier weights.

?? What does "test then train" evaluation do?
- It tests on data the model has already learned from.
- *It scores each example with the current model before the model learns from it, so every score is on unseen data.
- It trains twice.
- It skips testing.
>> Predicting before updating keeps the running score honest.

## 5
**Roots.** Robbins and Monro (1951) wrote the first theory of improving an estimate from noisy examples one at a time. Rosenblatt's perceptron (1958) and Widrow and Hoff's least-mean-squares rule (1960) were early online learners for classification and prediction. Zinkevich (2003) set online learning on a firm footing with "online convex programming", proving that simple gradient steps achieve small regret, meaning the total error is close to that of the best fixed model chosen in hindsight, even when the data is chosen by an adversary. Hazan's text on online convex optimisation gives the full theory.

**In industry.** McMahan and colleagues (2013) described Google's ad click system and the practical lessons of running online learning at huge scale. He and colleagues (2014) at Facebook found that how fresh the training data was affected the quality of click prediction, which supports updating often.

**The hard problem: forgetting and plasticity.** McCloskey and Cohen (1989) described "catastrophic forgetting" in networks that learn new material. Kirkpatrick and colleagues (2017) proposed elastic weight consolidation, which protects the weights that mattered for earlier tasks. Dohare and colleagues (2024) showed a second problem: in long runs of continual learning, standard deep networks gradually lose the ability to learn anything new, and a method that occasionally re-initialises unused units can keep them learning ([[sequence-nets]]).

**Large models.** Today's big language models are trained once and then frozen. Updating them as the world changes, without damaging what they know and without being poisoned, is open ([[continued-pretraining]], [[fine-tuning]]). Retrieval is the usual way to stay current for now ([[tune-or-retrieve]]).

Open: how to let large models keep learning safely after launch, without forgetting or losing the ability to learn.

?? What did Dohare and colleagues (2024) show about deep networks in long continual-learning runs?
- They always improve forever.
- *Standard networks can gradually lose the ability to learn new things, which a method of re-initialising unused units can reduce.
- They forget nothing.
- They need no data.
>> This loss of plasticity is a separate problem from forgetting old tasks.

@@ unsupervised
say: Unsupervised learning looks for structure in data that comes with no answers, such as groups of similar items, the directions along which data varies, or items that do not fit.
mixup: Unsupervised does not mean no human is involved, and it does not mean the results are objective. With no right answers to check against, the structure found depends on the method and the settings you choose, and you must judge whether it is useful.
real: In 2012 a Google team (Le and colleagues) trained a very large neural network on ten million frames taken from YouTube videos, with no labels at all. The network had about a billion connections and ran on 16,000 processor cores. Afterwards, the researchers found that one of its units responded strongly to cat faces, though nobody had ever told it what a cat was.

## 1
Imagine being handed a box of buttons with no instructions. Nobody tells you how to sort them. But you start anyway: these are round, those are square; these are big, those are small; these two look almost identical. Soon you have piles.

You found structure without a teacher. You never needed to be told "this is a coat button". You just noticed that some buttons are more alike than others.

**Unsupervised learning** is a computer doing this. It is given lots of examples with no answers attached, and it finds patterns: groups of similar things, the main ways the examples differ, or the odd one that does not belong.

It is the opposite of learning from flashcards where each card has the answer on the back.

?? What is missing in unsupervised learning?
- Data.
- *The right answers (labels) for the examples.
- A computer.
- Patterns.
>> It works only from the examples themselves.

## 2
**Unsupervised learning** discovers structure in data without labelled answers. Compare it with [[supervised]] learning, where each example comes with the answer the model should learn to give ([[labels]], [[learning]]).

**Three common jobs.**

- **Grouping** ([[clustering]]): find sets of similar examples, such as customer segments.
- **Simplifying** ([[pca]], [[dim-reduction]]): find a few directions that capture most of the variation, to summarise or draw high-dimensional data.
- **Spotting the odd one out** ([[anomaly]]): flag examples that do not look like the rest, such as an unusual payment.

Other jobs include modelling the distribution of the data so as to generate new examples ([[generative]]) and learning useful numerical summaries of things, called [[representation|representations]] or [[embedding|embeddings]].

**Why it matters.** Labels are costly: someone must mark each example. Unlabelled data is plentiful. If useful structure can be found without labels, you can learn from much more data.

**The glue is similarity.** With no labels, the only guide is which examples are alike ([[similarity]]). Almost every method boils down to a definition of "alike" plus a way to find groups, directions or outliers under that definition.

**What it is not.**

- It is not **supervised**: no answers.
- It is not [[self-supervised]] learning, which creates its own answers from the data, such as hiding a word and predicting it. Many people call this unsupervised too, but it is trained with an ordinary prediction loss. Pretraining a large language model is of this kind ([[pretraining]]).
- It is not automatically meaningful: a method will always return groups, even in random data.

**How to think about it.** Supervised learning answers "what is this?". Unsupervised learning answers "what is here?". The second question has no single right answer, so you need a purpose to judge it by: groups are good if a marketer can act on them, a direction is good if it keeps what you care about. The structure you find is often the first step before a supervised model, as with features, or segments to model separately.

?? Which is an example of an unsupervised task?
- Predicting house prices from past sales.
- *Grouping customers by how they shop, with no preset categories.
- Classifying emails as spam using labelled examples.
- Translating English to French from paired sentences.
>> No answers are given: the groups come from similarity alone.

## 3
**Finding groups by hand.** Six customers, each described by one number, their monthly visits: 1, 2, 3, 10, 11, 12. We ask for two groups using the "average then reassign" method of [[k-means]].

**Start.** Put the two group centres at 1 and 2 (a poor start, on purpose).

**Round 1.** Assign each point to the nearest centre.

- 1 goes to centre 1 (distance 0 versus 1).
- 2 goes to centre 2.
- 3 is 1 away from centre 2 and 2 away from centre 1, so it goes to centre 2.
- 10, 11 and 12 all go to centre 2.

So group A is {1} and group B is {2, 3, 10, 11, 12}. New centres: A = 1, B = $(2 + 3 + 10 + 11 + 12)/5 = 7.6$.

**Round 2.** Reassign.

- 1 goes to A.
- 2 is 1 from A and 5.6 from B: it goes to A.
- 3 is 2 from A and 4.6 from B: it goes to A.
- 10, 11, 12 go to B.

New centres: A $= (1 + 2 + 3)/3 = 2$, B $= (10 + 11 + 12)/3 = 11$.

**Round 3.** Nobody changes group, so we stop. The method found {1, 2, 3} and {10, 11, 12} without being told there were light and heavy users.

**Spotting an odd one.** Take payment amounts 20, 22, 19, 21, 23, 20 and 95. Without the 95, the average is $125/6 \approx 20.8$ and the typical spread is about 1.5. The 95 is about 50 spreads away. No label was needed to see it is unusual.

**A warning.** If you had asked for three groups, the method would have given you three. It does not tell you whether the structure is real.

?? In the worked example, why does the method stop after round 3?
- It ran out of points.
- *No point changed group in the round, so the centres stopped moving.
- The centres were equal.
- It reached 100 rounds.
>> When assignments no longer change, the groups have settled.

## 4
```python
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.ensemble import IsolationForest
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

Xs = StandardScaler().fit_transform(X)            # scale first: distances depend on units

for k in range(2, 9):                             # which k? compare, do not assume
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Xs)
    print(k, silhouette_score(Xs, km.labels_))

pca = PCA(n_components=0.95).fit(Xs)              # keep 95% of the variance
Z = pca.transform(Xs)

iso = IsolationForest(contamination="auto", random_state=0).fit(Xs)
scores = iso.score_samples(Xs)                    # lower = more unusual
```

**How do you know it worked?** There is no accuracy score, so you use indirect checks.

- **Internal measures**: silhouette (how much closer a point is to its own group than the next nearest), or the reconstruction error of PCA.
- **Stability**: refit on resamples; if the groups keep changing, they are not real ([[bootstrap]]).
- **Usefulness downstream**: do the groups help a later task, or do experts recognise them?
- **Look at examples**: read what is in each group, and plot them ([[eda]]).

**Settings that matter.** The choice of distance and scaling ([[feature-scaling]], [[similarity]]), the number of groups, and for density-based methods the neighbourhood size ([[density-clustering]]). For anomaly detection, the expected share of outliers.

**Failure modes.** High dimensions make all points look equally far apart ([[curse-dim]]); one feature in large units dominates; groups are not round, and k-means cuts them anyway; outliers drag cluster centres; and the method finds "structure" in pure noise.

**Choosing tools.**

| Goal | Methods |
|---|---|
| Groups, round shapes | k-means, Gaussian mixtures ([[em]]) |
| Groups, any shape | DBSCAN and other density methods |
| Nested groups | hierarchical clustering |
| Few directions | PCA, autoencoders ([[autoencoders]]) |
| Odd ones out | isolation forest, one-class models, reconstruction error |

?? Why scale features before clustering?
- To make the data larger.
- *Distances depend on units, so a feature measured in large numbers would dominate the groups.
- To remove labels.
- To increase the number of clusters.
>> Without scaling, the feature with the biggest numbers decides who is "close".

## 5
**Landmarks.** Le and colleagues (2012) showed that a network trained on unlabelled video frames could develop a detector for cat faces and human faces without labels, an early sign that large unlabelled data could produce useful features. Today's largest models are trained by predicting hidden or next pieces of unlabelled text, images and audio ([[self-supervised]], [[next-token]], [[contrastive]]). Chen, Kornblith, Norouzi and Hinton (2020) showed with SimCLR that a network trained to treat two views of the same image as similar and others as different learns features that classify well with few labels.

**Limits of what can be found.** Kleinberg (2002) proved an "impossibility theorem" for clustering: no method can satisfy three reasonable demands (scale-invariance, richness and consistency) at once, which shows that "the right clusters" is not a single well-defined thing. Locatello and colleagues (2019) studied attempts to learn representations in which each direction captures one separate factor of variation, such as shape or colour, and showed that without some labels or built-in assumptions this cannot be guaranteed, even in principle, and that results depend heavily on settings and random seeds.

**Open questions.**

- How to evaluate unsupervised results without labels, and how to know they are meaningful.
- How to learn structure that matches what people care about, such as objects and causes, rather than surface patterns ([[causality]]).
- How far learning from unlabelled data alone can go, and what a small amount of labelling adds ([[few-labels]]).

?? What did Kleinberg's (2002) impossibility theorem for clustering show?
- Clustering never works.
- *No clustering method can satisfy all three of scale-invariance, richness and consistency at once.
- K-means is always optimal.
- Labels are always required.
>> It shows that "the correct clustering" depends on which properties you choose to demand.

@@ serverless
say: Serverless functions are small pieces of code that the cloud runs only when called, scaling up and down by itself and billing you per call instead of per server.
mixup: Serverless does not mean there are no servers. There are, but someone else owns them, starts them when a request arrives and stops them when it ends. The price you pay is limits: short run times, cold starts and little control.
real: Amazon announced AWS Lambda in November 2014, the service that brought this style into wide use. It first supported only Node.js, ran code in response to events, and charged by how long the code ran, rounded up to the nearest 100 milliseconds. Since December 2020 Lambda has billed by the millisecond.

## 1
Think about how you get a taxi compared with owning a car. When you own a car you pay for it every day, in the garage and on the road. When you call a taxi, you pay only for the trip, and somebody else handles the car, the fuel and the parking.

**Serverless** is the taxi version of running code. You write a small function, for example "given a payment, return a fraud score", and hand it to a cloud provider. It sits there doing nothing and costing nothing. When a request arrives, the provider quickly starts a machine, runs your function, returns the answer and then lets the machine go.

If one request arrives, one runs. If ten thousand arrive at once, ten thousand run side by side. You never choose how many machines to rent.

?? When does a serverless function cost you money?
- All day, every day.
- *Only when it is called and running.
- Only at night.
- Only when it has an error.
>> You are billed for the calls and the time they use, not for idle waiting.

## 2
A **serverless function** (also called function-as-a-service) is code that a [[cloud]] provider runs on demand, in response to an event: a web request, a file arriving, a message on a queue, a timer.

**What the provider handles.** Finding a machine, starting your code in an isolated sandbox, scaling the number of copies up and down, patching the operating system, and billing.

**What you handle.** The function code, its settings (memory, timeout, permissions), and what it connects to.

**How it is billed.** Typically a small charge per request plus a charge for the memory used multiplied by the time ([[cost]]). If nothing is called, you pay nothing, or close to it.

**Where you meet it.** Small web endpoints, webhooks, file processing (resize an image when uploaded), scheduled jobs, glue between services, and many AI features: a function that calls a model API, cleans text or scores one record. Many such features sleep most of the day and wake when someone clicks.

**The trade-offs.**

- **Cold start**: the first call after a quiet spell must start a new sandbox and load your code, adding delay, from tens of milliseconds to several seconds, longer if the function loads a large model.
- **Limits**: a maximum run time (for AWS Lambda, 15 minutes), limits on memory and package size, no persistent local disk, and usually no GPU.
- **Statelessness**: each call may land on a different machine, so anything you need to remember must live elsewhere ([[state-store]], [[databases]]).
- **Lock-in and debugging**: each provider's events and permissions differ, and tracing across many small functions takes care ([[tracing]]).

**What it is not.** It is not a container you manage ([[docker]]), and not a long-running [[model-api]] service on a fixed server. Serverless is best for work that is bursty, short and independent.

**How to think about it.** Serverless turns a server's fixed cost into a per-use cost. That is a bargain when use is low or uneven, and a bad deal when traffic is high and steady all day, since then you pay a premium for convenience. The ideal case, shutting down completely when idle, is the idea of [[scale-to-zero|scaling to zero]].

?? What is a "cold start"?
- A function that fails in winter.
- *The extra delay when a function has to start a fresh sandbox after being idle.
- A function that is turned off permanently.
- A free trial.
>> The provider must start new capacity and load your code before it can answer.

## 3
**Cost, worked by hand.** Suppose a function runs 200 milliseconds per call at 1 GB of memory, and receives 1,000,000 calls in a month.

Memory-time used: $1{,}000{,}000 \times 0.2\ \text{s} \times 1\ \text{GB} = 200{,}000$ GB-seconds.

Using illustrative prices (check your provider's current price list): 0.0000167 per GB-second and 0.20 per million requests:

- Compute: $200{,}000 \times 0.0000167 \approx 3.34$
- Requests: $1 \times 0.20 = 0.20$
- **Total: about 3.54 a month**

An always-on small server might cost 30 a month whether used or not. At this traffic, serverless is about eight times cheaper.

**Where the lines cross.** Now take 100,000,000 calls a month: compute is $100 \times 3.34 = 334$ and requests 20, so about 354. A pair of steady servers might handle that for 100 to 200. So above a certain steady traffic, servers win. The break-even point depends on your function, but doing this sum before choosing is wise.

**Cold start arithmetic.** If a function loads a 400 MB model at 200 MB per second, loading takes 2 seconds. If traffic is so sparse that 1 in 10 calls hits a cold start, then 10 per cent of users wait over 2 extra seconds. Options: keep a few copies warm (a "provisioned" setting that costs money), shrink the model, or load the model once per sandbox, outside the handler.

**Concurrency.** If calls arrive at 50 per second and each takes 0.2 seconds, then on average $50 \times 0.2 = 10$ copies run at once ([[estimation]]). The provider starts 10 sandboxes; if traffic quadruples, it starts 40.

?? At 50 calls per second, each lasting 0.2 seconds, about how many copies of the function run at once?
- 0.2
- 5
- *10
- 250
>> Concurrency is arrival rate times duration: 50 × 0.2 = 10.

## 4
```python
import json, os
import boto3, joblib

# Runs once per sandbox (the cold start), not per call
MODEL = joblib.load(os.path.join(os.path.dirname(__file__), "model.joblib"))

def handler(event, context):
    body = json.loads(event["body"])
    row = [body["amount"], body["hour"], body["is_foreign"]]
    score = float(MODEL.predict_proba([row])[0, 1])
    return {"statusCode": 200, "body": json.dumps({"fraud_score": score})}
```

**Design points.**

- **Load heavy objects outside the handler** so warm calls reuse them.
- **Keep packages small**: large libraries lengthen cold starts. Container-image functions allow bigger packages (AWS allows up to 10 GB) but start slower.
- **Memory sets CPU**: on Lambda, more memory also means more CPU share, so a bigger setting can be cheaper if it finishes faster. Measure.
- **Timeouts and retries**: set a timeout below the caller's; make functions **idempotent**, meaning that running twice has the same effect as once, since events are often delivered more than once.
- **Concurrency limits**: cap them to protect the database behind the function ([[rate-limits]]).
- **Secrets and permissions**: give each function only the access it needs ([[secrets]], [[access-control]]).
- **Observability**: log structured data with a request ID; use distributed tracing ([[tracing]]).

**GPUs.** Classic functions have none. Serverless GPU platforms such as Modal, RunPod's serverless endpoints and Cloud Run with GPUs start a GPU container on demand. Cold starts are the main pain, since loading billions of weights takes seconds to minutes. Techniques include keeping weights on fast local disk, snapshotting memory, and keeping a minimum number of warm instances.

| Fit | Good for | Poor for |
|---|---|---|
| Serverless functions | bursty, short, stateless work | steady heavy traffic, long jobs |
| Containers on a cluster ([[kubernetes]]) | steady services, custom hardware | tiny, rare jobs |
| Fixed servers | very predictable load | uneven load |

?? Why load the model outside the handler function?
- It makes the model more accurate.
- *Code outside the handler runs once per sandbox, so warm calls reuse the loaded model instead of reloading it every time.
- Handlers cannot load files.
- It reduces the number of requests.
>> Loading a big model on every call would add the same delay each time.

## 5
**Why the model spread.** Jonas and colleagues (2019), in the Berkeley report "Cloud Programming Simplified: A Berkeley View on Serverless Computing", argued that serverless would grow because it removes the work of managing servers and bills only for use, while also naming its limits: poor support for storing state and for communication between functions. Shahrad and colleagues (2020) studied the invocations of Azure Functions and found that most functions are called rarely, so cold starts matter, and proposed policies that predict when to keep a function warm.

**Making it fast.** Agache and colleagues (2020) described Firecracker, the lightweight virtual-machine monitor that AWS built for Lambda, which starts isolated sandboxes in a fraction of a second while keeping strong isolation between customers ([[virtualisation]]).

**Serverless for large models.** Fu and colleagues (2024) presented ServerlessLLM, which speeds up loading large language models from fast storage onto GPUs, to make "pay only when used" serving of big models more practical. The gap is large: a function starts in milliseconds, while a big model can take many seconds just to load ([[local-models]], [[self-hosting]]).

**Agents.** Agents that run code or call tools create bursts of short tasks, a natural match for sandboxes that start fast and disappear ([[sandbox]], [[agent-runtime]]).

Open: GPUs that start in milliseconds, sharing one GPU safely among many functions ([[gpu-sharing]]), keeping state without giving up the model's simplicity, and a fair comparison of cost with always-on serving.

?? What did Shahrad and colleagues (2020) find about functions on Azure?
- Every function runs constantly.
- *Most functions are invoked rarely, so cold starts and keep-warm policies matter a great deal.
- Cold starts never happen.
- Functions cannot be measured.
>> Rarely called functions are the ones that fall asleep and pay the start-up delay.

@@ iac
say: Infrastructure as code describes servers, networks and permissions in versioned files, so any environment can be rebuilt exactly and every change can be reviewed.
mixup: Infrastructure as code is not just a script that runs once. It states the desired end result, and the tool works out what to change, so you can run it again and again and compare plans before anything is touched.
real: AWS CloudFormation launched in 2011, letting customers describe a set of Amazon resources in a template file. HashiCorp released the first version of Terraform in 2014, a tool that worked across many providers with one language. In 2023 HashiCorp changed Terraform's licence, and a group of companies forked the last open version as OpenTofu, which the Linux Foundation now hosts.

## 1
Picture two ways to make a gingerbread house. In one, a baker builds it by hand, and when asked to make the same house again, says "I think it had about twelve windows, maybe?" In the other, there is a written plan: exact measurements, where each window goes, which sweets to use. Anyone with the plan can build the same house, and when you want a change, you edit the plan and show it to a friend before baking.

**Infrastructure as code** is the written plan for your computing setup: the servers, the networks, the databases, the rules about who can touch what. Instead of clicking through a cloud website and trusting memory, you write it in files.

Because they are files, you can store them, share them, review changes, undo mistakes and rebuild the whole thing from scratch on a new day.

?? What is the main benefit of writing infrastructure as files?
- It makes servers faster.
- *You can rebuild it exactly, review changes before they happen, and see the history.
- It removes the need for the cloud.
- It makes data smaller.
>> A written plan can be repeated, reviewed and tracked in a way that hand-clicked settings cannot.

## 2
**Infrastructure as code** (IaC) means defining your [[cloud]] resources in text files, stored in [[git|version control]], and using a tool to create and update the real resources to match.

**Two styles.**

- **Declarative**: you write what you want ("three servers, one database, this firewall rule"), and the tool works out the steps. Terraform, OpenTofu and CloudFormation work this way.
- **Imperative**: you write the steps in a normal programming language. Pulumi and the AWS CDK let you use Python or TypeScript, though they still produce a desired state.

**The usual cycle.**

1. Write or edit the files.
2. Run a **plan**: the tool compares the files with what exists and lists what it would add, change or destroy.
3. People review the plan in a pull request ([[code-review]]).
4. **Apply**: the tool makes the changes, and records what it created in a **state** file.

**Why it matters.**

- **Repeatable**: make the same test, staging and production environments from the same files.
- **Reviewable**: every change has an author, a reason and a reviewer.
- **Recoverable**: after a disaster, rebuild from the files ([[disaster-recovery]]).
- **Discoverable**: the files document what exists.
- **Safer**: permission rules are written down and checked instead of being clicked into place.

**Where you meet it.** Any team that runs AI in the cloud: networks, GPU node pools, buckets for data, model registries, queues, monitoring ([[kubernetes]], [[clusters]]).

**What it is not.** It is not [[docker]], which packages your application. It is not configuration management (Ansible, Chef), which sets up software inside a machine, although the two are often used together. And it does not prevent mistakes by itself: a wrongly written file will faithfully create the wrong thing.

**How to think about it.** Treat your infrastructure like software: it has source, tests, reviews and releases. The key idea is **desired state**: the files say what should be true, and the tool's job is to close the gap between that and reality. It connects to [[gitops]], which goes a step further and makes the repository the only way changes get applied.

?? What does a "plan" step do?
- It deletes everything.
- *It compares the files with the real resources and lists what would change, before anything is changed.
- It writes the code for you.
- It starts the servers.
>> Seeing the planned changes first lets people catch mistakes before they happen.

## 3
**Plan by hand.** A team's file says it wants three things: a storage bucket, a database and a server of size "small". The cloud currently has the bucket and a server of size "tiny".

| Resource | In the files | In the cloud | Plan says |
|---|---|---|---|
| bucket | present | present | no change |
| database | present | missing | **create** |
| server | size small | size tiny | **change** (resize) |

The summary: 1 to add, 1 to change, 0 to destroy.

Someone then deletes the database by hand in the cloud console. Next plan: the database is missing again, so the plan says "1 to add". The files have pulled the world back to the agreed state. This is how drift (reality moving away from the files) is found ([[drift]]).

A small file in Terraform's language, HCL, looks like this:

```
resource "aws_s3_bucket" "features" {
  bucket = "fraud-features-prod"
}

resource "aws_instance" "api" {
  ami           = "ami-0abc1234"
  instance_type = "t3.small"
  tags = { Name = "fraud-api", Env = "prod" }
}
```

Change `t3.small` to `t3.medium` and the plan shows one change, marked `~`. Remove the whole block and it shows one destroy, marked `-`. New blocks show `+`.

**Many environments, one set of files.** Three environments with 40 resources each is 120 resources. Hand-built, that is 120 chances for a typo. With files, you write 40 and pass in the environment name.

**Cost of a mistake.** A plan that says "destroy 1" for a database you meant to keep is exactly what review is for.

?? In the plan table, why does the database row say "create"?
- The bucket is missing.
- *The files say it should exist, but it does not exist in the cloud.
- The database is too small.
- It is a duplicate.
>> A resource in the files and not in the real world is something the tool must create.

## 4
```python
# Pulumi: infrastructure in ordinary Python
import pulumi, pulumi_aws as aws

env = pulumi.get_stack()                       # "dev", "staging" or "prod"
bucket = aws.s3.Bucket(f"features-{env}")
pulumi.export("bucket_name", bucket.id)
```

```
# Terraform workflow, typically run in CI
terraform init                  # download providers, connect to remote state
terraform plan -out=tfplan      # review this output in the pull request
terraform apply tfplan          # apply exactly the reviewed plan
```

**Practical rules.**

- **Remote state with locking**: keep the state file in shared storage, not on a laptop, with a lock so two people cannot apply at once.
- **State holds secrets**: values such as database passwords may appear in it, so protect it like a secret ([[secrets]]).
- **Small modules**: package repeated patterns (a "model endpoint" or "GPU pool") into modules, with versions.
- **One source of change**: if people also click in the console, the files and reality drift apart. Restrict console write access, and run scheduled plans to detect drift.
- **Policy as code**: tools such as Open Policy Agent, Checkov or Sentinel check plans against rules, for example "no public buckets", "all disks encrypted", before they apply.
- **Pipeline**: run `plan` on every pull request and `apply` only after merge and approval ([[ci-cd]], [[gitops]]).
- **Blast radius**: split infrastructure into separate states by environment and by team, so a mistake in one place cannot wreck all.
- **Dangerous operations**: use `prevent_destroy` on critical resources, and read the plan for "must be replaced", which means delete and recreate.

**Failure modes.** Plans that show changes nobody made (often a provider default changing); two pipelines racing; a state file lost or corrupted; and big-bang changes that nobody can review. Practitioners fix these with state backups, locks, small changes, and importing existing resources into the state.

| Tool | Language | Notes |
|---|---|---|
| Terraform / OpenTofu | HCL | widest provider support |
| CloudFormation | JSON/YAML | AWS only, managed by AWS |
| Pulumi | Python, TypeScript, Go and others | real programming languages |
| AWS CDK | Python, TypeScript and others | produces CloudFormation |

?? Why use remote state with locking?
- To make plans shorter.
- *So that the whole team shares one record of what exists, and two people cannot apply changes at the same moment.
- To hide the files.
- To avoid using version control.
>> A shared, locked state stops conflicting changes and lost records.

## 5
**Practice and research.** Kief Morris's book *Infrastructure as Code* is the standard practitioner's reference. Researchers have studied IaC itself as code that can be faulty: Rahman, Parnin and Williams (2019) looked at scripts from open-source projects and found recurring "security smells", such as hard-coded passwords and weak defaults, and Rahman and colleagues (2019) surveyed the research field. Faults in infrastructure code are often the cause of outages and security leaks, so it deserves tests and reviews like any other code ([[testing]], [[threat-modelling]]).

**Beyond one tool.** Debate continues about where to write the desired state: in a special language, in a general one, or in Kubernetes objects managed by a controller loop ([[kubernetes]], [[helm]]). The licence change by HashiCorp in 2023 and the OpenTofu fork showed that the tools themselves are a dependency worth thinking about ([[supply-chain]]).

**AI and infrastructure.** Language models can draft Terraform, and agents are starting to propose changes, read plans and run checks. This is promising, because infrastructure code is highly structured and has a built-in preview, the plan. But it is risky too: a plausible but wrong change can open a network or delete a database. Sensible patterns keep the plan as the gate, give agents only narrow permissions, and require human approval for destructive changes ([[human-in-loop]], [[tool-permissions]], [[coding-agents]]).

**Infrastructure for AI.** Declaring GPU capacity, quotas and networks as code is becoming the norm, since these are expensive and slow to fix by hand ([[gpus-on-k8s]], [[datacentres]]).

Open: how to test infrastructure changes before applying them, how to detect and repair drift safely, and how much of the writing and reviewing can be handed to AI without raising risk.

?? Why is the plan a good safety gate when AI proposes infrastructure changes?
- It makes the AI smarter.
- *It shows exactly what would be added, changed or destroyed before anything is applied, so a person or policy check can stop a bad change.
- It deletes the AI's code.
- It avoids needing files.
>> A preview of the real effects turns a plausible-looking change into something that can be checked.

@@ images-registries
say: A container image is a stack of read-only layers packaged with its settings, and a registry is the shared store that every machine pulls images from when it starts a container.
mixup: An image is not a running container, and a tag is not a fixed version. The image is the recipe and ingredients; the container is one running meal. A tag such as "latest" is a movable label, so only the digest, a fingerprint of the content, names exactly what you will get.
real: In November 2020 Docker introduced pull limits on its public registry, Docker Hub: anonymous users could pull 100 images per six hours, and signed-in free users 200. Many teams found their build pipelines and clusters failing at once, because they were all pulling from the same shared address, and began to copy the images they depended on into registries of their own.

## 1
Think of a layered cake that is sold by the slice. The bottom layer is the same sponge in every cake. On it goes a layer of jam, then cream, then a decoration that is different for every order.

If a bakery has to make a hundred cakes that differ only in the decoration, it does not bake a hundred sponges. It bakes one sponge, one jam and one cream, and adds a different top to each.

A **container image** is built the same way, in layers: the operating system basics at the bottom, then the programming language, then your libraries, then your own code on top. Layers that haven't changed are shared and reused.

A **registry** is the shop that holds all the finished layers. When a computer needs to run your software, it goes to the registry, collects only the layers it doesn't already have, and starts the container.

?? Why are images built in layers?
- So they look nicer.
- *Unchanged layers can be shared and reused, so builds and downloads only handle what is new.
- Because computers can only read three things at a time.
- To hide the code.
>> A change to the top layer does not force everything underneath to be rebuilt or downloaded again.

## 2
A **container image** is a read-only package: a stack of file-system layers plus metadata, such as which command to run, which environment variables to set and which user to run as ([[docker]]). Running an image gives you a container.

**Layers.** Each instruction in a build (installing packages, copying files) adds a layer. Each layer is stored once and identified by a hash of its content, its **digest**. Two images that share their bottom layers store and download those layers only once.

**Registries.** A **registry** stores images and serves them over a standard protocol. Each image lives in a repository and has:

- **Tags**: human-friendly labels such as `1.4.2` or `latest`. A tag can be moved to point at a different image.
- **Digests**: a fingerprint such as `sha256:ab12...`, which always means exactly the same bytes.

Public registries include Docker Hub and GitHub's container registry. Cloud providers offer private ones (AWS ECR, Google Artifact Registry, Azure Container Registry), and you can run your own (Harbor).

**The path.** You build the image, **push** it to a registry, and every machine in your system **pulls** it when it needs to start a container ([[kubernetes]], [[ci-cd]]).

**Why it matters.** The image is what makes "it works on my machine" true everywhere: the same bytes run on a laptop, in testing and in production. For AI, images carry the model server, GPU libraries and sometimes the model itself.

**What it is not.** It is not a virtual machine with its own kernel ([[virtualisation]]). It is not a container: one image can start many containers. And a registry is not a code host: it holds built artefacts, not source.

**How to think about it.** The image is a frozen, shippable snapshot, and the registry is the single place everybody agrees to get it from. That makes the registry a choke point for speed (pulls start your service) and for safety (whatever is in the registry will run in production, so what goes in must be trusted) ([[supply-chain]]).

?? What is the difference between a tag and a digest?
- They are the same thing.
- *A tag is a movable label; a digest is a fingerprint of the exact content and never changes.
- A digest can be moved; a tag cannot.
- Tags are only for private registries.
>> Pin to the digest when you need to be sure of exactly what you will run.

## 3
**Layers and caching, worked by hand.** An image for a fraud API is built from a Dockerfile in four steps. Illustrative sizes:

| Step | Layer | Size |
|---|---|---|
| `FROM python:3.11-slim` | base | 50 MB |
| `RUN pip install -r requirements.txt` | libraries | 400 MB |
| `COPY model.joblib .` | model | 300 MB |
| `COPY app/ .` | your code | 2 MB |

Total: 752 MB.

**You change one line of your code.** Only the last layer changes. The builder reuses the three cached layers above it and builds just the 2 MB layer. Pushing to the registry sends 2 MB, since the registry already has the other three. A server that already has the image pulls 2 MB, not 752.

**You change the requirements file.** The libraries layer changes, and **every layer after it** must be rebuilt, because layers depend on those below them. So the model and code layers are rebuilt too: 400 + 300 + 2 = 702 MB to send.

**Order matters.** If you had put `COPY app/ .` before installing libraries, then each code change would invalidate the 400 MB library layer, and every small edit would cost 700 MB. Put what changes least at the bottom and what changes most at the top.

**A cluster of 20 nodes.** A new version with a changed code layer: $20 \times 2$ MB $= 40$ MB of pulling. With a changed libraries layer: $20 \times 702$ MB $\approx 14$ GB. If each node pulls at 100 MB per second, the second case takes about 7 seconds per node, and much longer if all nodes hit one registry at once.

**Digest check.** If you pull `fraud-api:latest` on Monday and again on Friday, you might get different bytes. A digest, `fraud-api@sha256:...`, will not.

?? Why should the line that copies your application code usually come after installing libraries in a Dockerfile?
- It makes the code run faster.
- *Code changes often, and a change invalidates every layer after it, so keeping it last avoids rebuilding and pushing the big library layer.
- Libraries must always be installed last.
- It reduces the number of layers.
>> Layers below a changed layer can be reused; layers above it must be rebuilt.

## 4
```dockerfile
# syntax=docker/dockerfile:1
FROM python:3.11-slim AS build
WORKDIR /w
COPY requirements.txt .
RUN --mount=type=cache,target=/root/.cache/pip \
    pip install --prefix=/install -r requirements.txt

# Final stage: a small image with no build tools
FROM python:3.11-slim
RUN useradd -m app
COPY --from=build /install /usr/local
COPY app/ /srv/app/
# Do not run as root
USER app
CMD ["python", "-m", "uvicorn", "app.main:api", "--host", "0.0.0.0", "--port", "8080"]
```

```
docker build -t registry.example.com/fraud/api:1.4.2 .
docker push  registry.example.com/fraud/api:1.4.2
docker inspect --format='{{index .RepoDigests 0}}' registry.example.com/fraud/api:1.4.2
```

**Good practice.**

- **Multi-stage builds** keep compilers and caches out of the final image.
- **A `.dockerignore` file** keeps data, `.git` and secrets out of the build ([[secrets]]).
- **Pin versions** of base images and libraries, and deploy by digest in production, so a deploy is exactly what was tested ([[release-versioning]]).
- **Scan** images for known vulnerabilities (Trivy, Grype) in the pipeline, and **sign** them (Sigstore's cosign) so clusters can refuse unsigned ones ([[supply-chain]], [[model-signing]]).
- **Mirror** the public images you depend on into your own registry, to avoid rate limits and outages.
- **Clean up old tags** with retention rules, because registries fill up.

**AI-specific.** GPU images are large, often several gigabytes, because they bundle CUDA libraries ([[cuda]]). Pulling them is a real part of start-up time ([[autoscaling]], [[scale-to-zero]]). Options:

- Keep model **weights outside** the image, in object storage or a shared volume, and load them at start. This keeps images small and lets many model versions share one image.
- **Pre-pull** images onto GPU nodes.
- Use **lazy pulling** (such as eStargz or Seekable OCI), which starts the container before the whole image has arrived.

**Failure modes.** `latest` changing under you; images that work only for one CPU type (build multi-architecture images if you mix x86 and ARM); a registry outage stopping all deployments; layers with secrets baked in that remain in the image history.

?? Why is it risky to bake a secret into an early layer of an image, even if a later layer deletes it?
- Deleting is not allowed in Docker.
- *The earlier layer still contains the secret, and anyone who pulls the image can read it from there.
- It makes the image too small.
- It breaks the digest.
>> Layers are immutable; a later delete only hides the file in the final view.

## 5
**Standards.** The Open Container Initiative, set up in 2015 under the Linux Foundation, defines the open formats for images and for how registries distribute them, so tools from different vendors work together. The same registries now store other artefacts too, such as Helm charts, signatures and software bills of materials, and are being used to ship models ([[helm]], [[ai-bom]]).

**Start-up speed.** Harter and colleagues (2016) measured how Docker containers start and found that pulling the image was most of the delay (about three quarters of the start-up time) even though only a small share of the downloaded data was actually read. Their system, Slacker, fetched files lazily, as they were needed, and lazy pulling is now a standard idea for large images.

**Trust.** Newman, Meyers and Torres-Arias (2022) described Sigstore, a free service for signing software and recording the signatures in a public log, so users can check who built an artefact without managing long-lived keys. Studies of public images, such as Shu, Gu and Enck (2017), found that many popular images contained known security flaws, which is why scanning and signing are now routine ([[supply-chain]]).

**AI supply chain.** Model files and agents' tool images join the list of artefacts to sign and scan, and a model file can itself contain code that runs when loaded, so formats that cannot execute code are preferred ([[model-formats]]). A bill of materials should list the model, the data, the libraries and the image ([[ai-bom]]).

Open: signing and scanning that cover models and data as well as code; pulling multi-gigabyte images in seconds, not minutes; and knowing whether a clean scan means a safe image, since scanners only find what is already known.

?? What did Harter and colleagues (2016) find about starting containers?
- The CPU was the slowest part.
- *Pulling the image dominated start-up time, though only a small part of the downloaded data was actually used.
- Registries are never slow.
- Layers cannot be shared.
>> Fetching only the needed files lazily can cut most of the wait.

@@ rest-grpc
say: REST and gRPC are two common ways for services to call each other: REST sends readable web requests, usually as JSON, while gRPC sends compact, typed binary messages over a persistent connection.
mixup: Neither one is simply faster or better. REST is easier to read, test and use from anywhere; gRPC is more compact and strict, and supports streaming, but needs generated code and is harder to inspect. Many model servers offer both.
real: Roy Fielding described REST in his 2000 doctoral dissertation at the University of California, Irvine, as the design principles that explain why the web scales, drawing on his work on the HTTP standard. Google open-sourced gRPC in 2015, based on Stubby, the internal system its services had used for years to call each other, and built it on HTTP/2 and Protocol Buffers.

## 1
Two ways to order food.

At a restaurant counter you speak plain language: "I'd like a cheese sandwich, please." Anyone can understand you, from a tourist to a child. It takes a few words, and the cook has to read your meaning.

In a busy kitchen, the staff use a short code: "Table four, number seven, no onions." It is quick, exact and takes fewer words, but only people who learned the code can use it.

**REST** is the counter: requests are in plain, readable text that any web tool can send. **gRPC** is the kitchen code: messages follow a strict agreed format and are packed small, so they are quicker and cannot be misread, but both sides must share the code book.

Services in a system talk to each other all day, and these are the two common languages.

?? What is the key trade-off between REST and gRPC?
- One uses electricity and the other does not.
- *REST is easy to read and use from anywhere; gRPC is more compact and strict but needs shared definitions and tooling.
- gRPC is always slower.
- REST cannot send numbers.
>> Readability and reach on one side, efficiency and strictness on the other.

## 2
Services need a common way to ask each other to do things: an [[apis|API]]. Two styles dominate.

**REST** (representational state transfer) uses ordinary web requests ([[http-json]]). You send an HTTP request to a web address, with a verb:

- `GET /models/fraud` to read,
- `POST /models/fraud/predict` with a JSON body to ask for a prediction.

The reply has a status code (200 for success, 404 for not found, 429 for too many requests, 500 for a server error) and usually a JSON body. It is human-readable, works in any browser or with `curl`, and every programming language can use it.

**gRPC** is a framework for calling functions on another machine as if they were local. You describe the calls and message shapes in a `.proto` file. A tool generates client and server code in many languages. Messages are packed into compact binary form with Protocol Buffers and sent over HTTP/2, which allows many calls on one connection and streaming in both directions.

**Where you meet them.** Model servers answer over both ([[model-servers]]). Public web APIs, including most LLM APIs, use REST with JSON. Inside a company, between internal services where speed matters, gRPC is common.

**What they are not.** Neither is a way to run a model; they are the doorways through which a [[model-api]] is reached. And "REST" is often used loosely for any JSON-over-HTTP API.

**How to think about it.** The question is who the callers are. If they are unknown, many and varied (browsers, partners, scripts), choose the format everyone can use: REST. If they are your own services, called millions of times, and you want strict contracts and streaming, gRPC pays off. This is the same trade as [[data-contracts]]: how strict a promise do both sides need to make? Streaming matters for language models, where tokens are sent as they are produced ([[streaming]]).

?? Which format is typically used for the body of a REST request to a model API?
- Protocol Buffers.
- *JSON.
- Images only.
- Binary machine code.
>> REST APIs usually send readable JSON text over HTTP.

## 3
**How much smaller is gRPC?** Send a payment: an amount of 120.5 and a country code "AE".

**As JSON:** `{"amount":120.5,"country":"AE"}`

Count the characters: `{` is 1, `"amount"` is 8, `:` is 1, `120.5` is 5, `,` is 1, `"country"` is 9, `:` is 1, `"AE"` is 4 and `}` is 1. That is **31 bytes**.

**As Protocol Buffers**, with the shape

```
message Payment { double amount = 1; string country = 2; }
```

the field names are not sent, only field numbers:

- amount: 1 byte for the field number and type, plus 8 bytes for a 64-bit number = 9
- country: 1 byte for the field number and type, 1 byte for the length, plus 2 bytes of text = 4

Total: **13 bytes**, about 42 per cent of the JSON.

**A bigger message.** A model input of 1,000 numbers in JSON, each like `0.123456,`, takes about 9 bytes each, around 9,000 bytes. As packed 32-bit floats, it takes 4,000 bytes plus a few for the header. Image tensors and embeddings are where the gap matters most.

**The cost of readability.** Besides size, JSON must be parsed from text to numbers, which is slower than reading binary. At a few requests a second, this doesn't matter. At 50,000 per second, it can be a large share of CPU.

**Latency.** A new connection needs a handshake (about one round trip, more with TLS). HTTP/2 reuses one connection for many calls, which gRPC always does ([[dns-tls]]). With a 20 ms round trip, one hundred fresh connections cost 2 seconds of waiting in total, while one shared connection costs 20 ms once.

?? Why is the Protocol Buffers message smaller than the JSON message?
- It drops the data.
- *It sends field numbers and raw binary values instead of field names and text digits.
- It uses a different internet.
- It compresses with a secret key.
>> Names are in the shared definition, not repeated in every message.

## 4
```python
# REST: a FastAPI endpoint
from fastapi import FastAPI
from pydantic import BaseModel

class Payment(BaseModel):
    amount: float
    country: str

api = FastAPI()

@api.post("/v1/score")
def score(p: Payment):
    return {"fraud_score": model_score(p.amount, p.country)}
```

```protobuf
// gRPC: the contract lives in a .proto file
syntax = "proto3";
service Scorer { rpc Score (Payment) returns (ScoreReply); }
message Payment   { double amount = 1; string country = 2; }
message ScoreReply { double fraud_score = 1; }
```

```python
# gRPC client (stubs generated by protoc / grpcio-tools)
import grpc, scorer_pb2, scorer_pb2_grpc
channel = grpc.insecure_channel("scorer:50051")         # use TLS in production
stub = scorer_pb2_grpc.ScorerStub(channel)
reply = stub.Score(scorer_pb2.Payment(amount=120.5, country="AE"), timeout=0.2)
```

| | REST + JSON | gRPC |
|---|---|---|
| Format | text | binary |
| Contract | optional (OpenAPI) | required (.proto) |
| Streaming | one-way (server-sent events) | both ways, built in |
| Browsers | native | needs gRPC-Web or a proxy |
| Debugging | `curl`, browser | needs special tools (grpcurl) |
| Typical use | public APIs, simple services | internal, high-volume, streaming |

**Practical points.**

- **Set deadlines**: gRPC passes a timeout along the call chain, so a slow service doesn't hold everything up (the `timeout=0.2` above). Do the same for REST with client timeouts.
- **Version the contract**: add fields, do not renumber or reuse them. In REST, version the path (`/v1/`).
- **Load balancing**: gRPC reuses one long connection, so a balancer that spreads *connections* will send all calls to one server. Use one that spreads *calls*, or client-side balancing ([[load-balancing]]).
- **Idempotency and retries**: only retry calls that are safe to repeat.
- **Model servers**: NVIDIA Triton and KServe's open inference protocol expose both HTTP/REST and gRPC; gRPC is usually chosen for large tensors and high request rates ([[model-servers]]).
- **Errors**: use the status codes properly; a 200 with an error in the body defeats monitoring ([[monitoring]]).

?? Why can gRPC cause uneven load on servers behind a simple connection-level balancer?
- gRPC uses UDP.
- *It keeps one long-lived connection and sends many calls over it, so spreading connections does not spread calls.
- gRPC cannot be balanced at all.
- gRPC servers are weaker.
>> One busy connection pinned to one server carries all its calls there.

## 5
**Foundations.** Fielding (2000) defined REST as a set of constraints, including statelessness, a uniform interface and cacheability, and showed how they let the web grow to huge size. Much of what is called REST today follows only part of those ideas. Kleppmann's *Designing Data-Intensive Applications* (2017) compares formats such as JSON, Protocol Buffers and Avro, with attention to how data formats can change over time without breaking old readers.

**Newer protocols.** HTTP/3, built on QUIC, removes some connection delays and is increasingly used for the web. For agents, the Model Context Protocol uses JSON-RPC messages between a model client and tool servers ([[mcp]], [[mcp-servers]]), and Google's Agent2Agent protocol also builds on web standards ([[a2a]]). Agent protocols mostly reuse the patterns here: a structured request with named arguments, a structured reply, and streaming for long answers ([[tool-schemas]]).

**Language models change the shape of calls.** A reply is not one message but a stream of tokens that may last tens of seconds. This favours server-sent events or gRPC streaming over a simple request and reply, and makes timeouts, cancellation and backpressure matter more ([[streaming]], [[latency]]).

**Open questions.**

- Which protocols will carry agents' long-running, tool-heavy conversations reliably, including resuming after a break ([[long-running]], [[pause-resume]])?
- How to keep strict typed contracts while letting models produce free-form, evolving arguments ([[structured-output]])?
- How to secure and authorise calls made by autonomous agents on behalf of people ([[agent-identity]], [[auth]]).

?? What did Fielding's 2000 dissertation do?
- Invented Protocol Buffers.
- *Defined REST as a set of design constraints that explain why the web scales.
- Created JSON.
- Open-sourced gRPC.
>> REST describes the architectural principles behind HTTP and the web.

