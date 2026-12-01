@@ base-rates
say: Before you read the evidence, ask how common the thing was to begin with, because a rare event stays rare even after a good test says "yes".
mixup: A test that is right 99% of the time does not mean a positive result is 99% likely to be true. How often the thing happens in the first place (the base rate) decides how many of the positives are real.
real: On 9 November 1999 a solicitor named Sally Clark was convicted at Chester Crown Court, by a ten to two majority, of murdering her two baby sons, after a prosecution paediatrician, Sir Roy Meadow, told the jury that the chance of two cot deaths in an affluent family was about 1 in 73 million. In October 2001 the Royal Statistical Society said there was no statistical basis for the figure. It had been found by squaring the chance of one cot death, which wrongly treats the two deaths as unrelated, and it was reported as if it were the chance she was innocent. Her first appeal failed in 2000. The Court of Appeal quashed both convictions in January 2003, mainly because medical test results from the second baby's post-mortem had not been disclosed to the defence; in its written reasons that April the court also called the 73 million figure a distraction.

## 1
A school has 1,000 pupils and one of them is a magician. A fortune-teller says she can spot magicians. She is right about the magician, and she wrongly points at 1 in every 100 ordinary pupils. She points at someone, and you have to guess: is that pupil a magician?

Out of 999 ordinary pupils she will wrongly point at about 10. Add the one real magician and she points at about 11 people. Only one of them is a magician. So when she points at a pupil, the chance is about 1 in 11, even though she seems very good.

The surprise comes from forgetting how few magicians there were to begin with. When something is rare, even a small rate of false alarms creates more false alarms than real cases.

The "how common was it to start with?" number is called the **base rate**, and asking for it first is a habit worth building.

?? A rare illness affects 1 person in 1,000. A test gives a false alarm for 1 healthy person in 100. Why do most positive results turn out to be false alarms?
- The test is badly built.
- *There are far more healthy people than ill ones, so even a small false alarm rate produces more false alarms than real cases.
- Ill people hide their symptoms.
- Positive results are always wrong.
>> About 10 healthy people raise the alarm for every 1 ill person, so most alarms are false.

## 2
The **base rate** is how often something happens in the whole group you are looking at, before you look at any particular case. A bank might find that 1 transaction in 1,000 is fraud. A hospital might find that 2 in 100 scans show a tumour. The base rate is where reasoning should start.

**Why it matters.** People tend to be so struck by the specific evidence (the alarm, the test, the vivid story) that they ignore the base rate. This is called the base-rate fallacy. An AI practitioner meets it all the time: a fraud model with a 1% false alarm rate sounds excellent until you find that fraud is 0.1% of traffic, and the analysts are buried in false alarms. Accuracy figures can hide this ([[metrics]], [[confusion-matrix]]).

**What it is not.** The base rate is not the answer. It is the starting point that evidence then moves, up or down. A very strong signal can still beat a low base rate. And it is not the same as the chance of the evidence: "99% of fraud is flagged" and "99% of flags are fraud" are different sentences, and mixing them up is the most common mistake in this area ([[conditional]]).

**How to think about it.** Think of two questions. First: how common is this, in the group I am drawing from? Second: how much does this evidence change that? [[bayes|Bayes' theorem]] is the exact way to combine the two. The base rate is the prior in that formula. If you remember only one habit, make it this one: say the base rate out loud before you read the test result.

**Where you meet it.** Fraud alerts, spam filters, medical screening, security monitoring, content moderation and any system that hunts for rare events. The harder the target, the more the base rate matters.

?? A fraud model catches 99% of fraud and wrongly flags 1% of honest transactions. Fraud is 0.1% of transactions. Roughly what share of flagged transactions are fraud?
- 99%
- 50%
- *About 9%
- 1%
>> Of 100,000 transactions, 99 frauds are caught and 999 honest ones are flagged, so 99 out of 1,098 flags are real, about 9%.

## 3
**Natural frequencies.** The easiest way to do this by hand is to turn percentages into counts of people, or transactions.

Take 100,000 transactions. Fraud is 1 in 1,000, the model catches 99% of fraud, and it flags 1% of honest transactions.

| Group | Count | Flagged |
|---|---|---|
| Fraud | 100 | 99 |
| Honest | 99,900 | 999 |
| All | 100,000 | 1,098 |

Share of flags that are fraud: $99 / 1{,}098 \approx 0.090$, about 9%. Nine in ten alerts are false alarms, with a model that sounds excellent.

**The same sum with Bayes.** Let $F$ be "fraud" and $A$ be "flagged".

$$P(F \mid A) = \frac{P(A \mid F)\,P(F)}{P(A \mid F)\,P(F) + P(A \mid \text{not } F)\,P(\text{not } F)} = \frac{0.99 \times 0.001}{0.99 \times 0.001 + 0.01 \times 0.999} \approx 0.090$$

**Change only the base rate.** If fraud were 1 in 100 (1,000 in 100,000), the model would catch 990 and flag 990 of the 99,000 honest ones. Then $990 / (990 + 990) = 50\%$. Same model, ten times the base rate, and the share of real alerts goes from 9% to 50%.

**The cot death case.** The 1 in 73 million figure came from taking an estimate of about 1 in 8,543 for one cot death in such a family and squaring it: $8543^2 = 72{,}982{,}849$, which rounds to 73 million. That is only right if the two deaths are independent. They may not be, because families can share genes and surroundings. And even a true tiny number would not be the chance of innocence. The fair comparison is between two rare explanations: two natural deaths against two murders. A 2004 calculation by the statistician Ray Hill, as reported in secondary sources, found two natural deaths were several times more likely than two murders.

?? A model with a 1% false alarm rate monitors 200,000 honest events and 200 real events. About how many false alarms will it raise?
- 2
- 20
- *About 2,000
- 200,000
>> One percent of 200,000 honest events is 2,000 false alarms, ten times the 200 real events.

## 4
**A function worth keeping in your tools.**

```python
def posterior(prevalence, sensitivity, false_positive_rate):
    """Chance that a flagged case is real."""
    hit = prevalence * sensitivity
    false_alarm = (1 - prevalence) * false_positive_rate
    return hit / (hit + false_alarm)

for prevalence in (0.0001, 0.001, 0.01, 0.1):
    print(prevalence, round(posterior(prevalence, 0.99, 0.01), 3))
# 0.0001 0.01
# 0.001 0.09
# 0.01 0.5
# 0.1 0.917
```

The table is the whole lesson: the same detector goes from 1% to 92% reliable as the base rate rises.

**Practical points.**

- **Report precision, not only accuracy or recall.** Precision is the share of alerts that are real, and it depends directly on the base rate ([[metrics]], [[confusion-matrix]]).
- **Evaluation sets must keep the real base rate.** If you balance a test set 50/50 for convenience, its precision will look far better than it will be in production. Re-weight, or report results at the true prevalence ([[test-set]]).
- **Base rates drift.** A fraud wave, a new customer segment or a season changes them, so a threshold chosen last year can swamp analysts this year ([[drift]], [[monitoring]]).
- **Set thresholds by cost.** If an analyst can review 200 alerts a day, choose the threshold so the model produces about that many, then measure how many are real.
- **Calibrated scores need the prior.** A probability from a model trained on balanced data must be adjusted before it is used on real traffic ([[calibration]]).

**Failure modes.** Quoting sensitivity as if it were the chance a flag is right; testing on a rebalanced set and shipping at the true rate; applying a national base rate to a very different subgroup; and treating a rare-event warning as proof because the story it tells is vivid.

**Debugging tip.** Sample 100 alerts from production each week and count how many are real. That one number, tracked over time, is the live precision, and it will tell you quickly when the base rate has moved.

?? You test a classifier on a set where half the cases are positive, then deploy it where 1 case in 500 is positive. What is likely to happen to its precision?
- It stays the same.
- It improves.
- *It falls sharply, because false alarms from the huge negative group now swamp the real positives.
- It becomes 100%.
>> Precision depends on the base rate, so a test at 50% prevalence says little about performance at 0.2%.

## 5
**The idea has deep roots in psychology.** Kahneman and Tversky (1973) showed that people predicting outcomes lean on how well a description fits a type and largely ignore how common the type is. Bar-Hillel (1980) went on to study when base rates are used and when they are dropped, finding that people use them when they seem causally relevant to the case. Gigerenzer and Hoffrage (1995) argued that the difficulty is largely one of presentation: when the problem is posed in natural frequencies (counts, like the table above) instead of percentages, far more people reason correctly.

**In courts.** The cot death case is a standard teaching example of the prosecutor's fallacy, the habit of swapping "how unlikely is this evidence if the person is innocent?" for "how unlikely is it that the person is innocent?". The Royal Statistical Society issued a statement in October 2001 and wrote again to the Lord Chancellor on 23 January 2002, and its concern was the way statistics were used in evidence, not only this one number.

**In AI.** The same trap appears when anomaly detectors, content filters and safety classifiers are judged by benchmarks that are far more balanced than reality. Work on out-of-distribution detection, such as the baseline paper by Hendrycks and Gimpel (2017), is evaluated on mixtures chosen by the researchers, and the effective base rate in a deployed system can be very different ([[drift]], [[evals]]).

**What is still open.**

- How to evaluate rare-event systems fairly when real positives are so scarce that a test set has only a handful.
- How to choose a base rate for a new situation with no history, where the choice of comparison group is itself a judgement ([[reference-class]]).
- How to explain precision, prevalence and false alarms to people who must act on alerts, such as clinicians, juries and customers.

**Sources.** The Sally Clark case: the Court of Appeal judgment, R v Clark [2003] EWCA Crim 1020, at https://caselaw.nationalarchives.gov.uk/ewca/crim/2003/1020 (read directly: conviction on 9 November 1999 by a ten to two majority, first appeal dismissed 2 October 2000, figure of 1 in 73 million obtained by squaring 1 in 8,543, quashed mainly on undisclosed microbiological evidence, reasons handed down 11 April 2003); the Royal Statistical Society letter of 23 January 2002 to the Lord Chancellor at https://www.rss.org.uk/RSS/media/File-library/Membership/Sections/2020/Sally-Clark-RSS-letter-2002.pdf (read directly: invalid calculation, independence assumption unjustified, prosecutor's fallacy in press reports). The October 2001 statement and the Ray Hill figure are taken from the encyclopaedia summary at https://en.wikipedia.org/wiki/Sally_Clark, because the 2001 statement itself could not be opened.

?? Why was the figure "1 in 73 million" misleading in the Sally Clark trial?
- Because the calculation was done on a computer.
- *Because it treated two linked events as independent, and because it was presented as the chance she was innocent.
- Because cot deaths never happen twice.
- Because the number was too large for a jury to follow.
>> Squaring the chance of one death assumes independence, and a rare event is not by itself the chance of innocence, since the rival explanation is also rare.

@@ replicating-results
say: A finding is only worth building on once someone else, with different data and no stake in it, gets the same answer.
mixup: A result that did not replicate is not proved false, and one that did replicate is not proved true. Replication tells you how reliable a result is under the conditions tried, which is a different question from why it happens.
real: In 2015 the Open Science Collaboration, a large team of researchers, repeated 100 published studies from three psychology journals and reported the results in the journal Science. Of the original studies, 97% had reported a statistically significant result, but only 36% of the repeats did, and the typical effect found in the repeats was about half the size of the original.

## 1
Imagine a friend tells you she found a trick to win at a card game. She tried it once and it worked. You are pleased for her, but you do not yet bet your savings on it. You ask her to try again, and then you try it yourself, with a different pack of cards.

If it works every time and for everyone, you start to believe it. If it worked once and then never again, it was probably luck.

Scientists and engineers do the same thing. A result that someone else, in a different place with different data, can get again is much more trustworthy than one that only worked in the original lab.

Getting the same result again by repeating the work is called **replication**, and in AI it is often called reproducing a result.

?? A person claims a trick works. What is the best way to start trusting it?
- Hear her tell the story again.
- *See other people get the same result on their own.
- Check that she is confident.
- See it work once more in the same room.
>> Independent repeats are much harder to explain by luck than a single success.

## 2
**Replicating results** means repeating a study or an experiment, using the same method, to see whether you get the same finding. It is worth separating two ideas:

- **Reproducing** means taking the same data and the same code and getting the same numbers. It checks the bookkeeping.
- **Replicating** means collecting new data (or using a new setup) and asking the same question. It checks whether the finding is real.

**Why it matters.** Published results are a filtered sample. A finding that looked impressive by chance is much more likely to be noticed and published than one that looked dull. So a single study is weaker evidence than it appears ([[selection-bias]], [[multiple-testing]]). In AI, a model that scored well in one paper may have used a lucky random seed, a leaked test set or settings tuned on the test data ([[leakage]], [[overfitting]]).

**What it is not.** It is not an accusation of dishonesty. Most failed replications come from chance, small samples, hidden differences in method or data, and honest mistakes. It is also not a single yes or no: you can get a smaller effect, or one that holds in some settings and not others.

**How to think about it.** Treat a first result as a claim, not a fact. Ask how many ways it could have come out well by chance, and what would have to be true for a repeat to give a different answer. The more surprising the claim and the weaker the study, the more you want a replication before building on it. The ideas of [[hypothesis-tests]], [[test-set]] and [[determinism|reproducible training]] are the tools you use.

?? A study finds a surprising effect in 20 people. What is a sensible response?
- Accept it, since it was published.
- Reject it, since the group was small.
- *Treat it as a promising claim and look for a larger or independent repeat.
- Ignore it for ever.
>> A small, surprising result is weak evidence on its own, and an independent repeat is the best way to firm it up.

## 3
**Why chance alone can fool a field.** Suppose researchers test 1,000 ideas. Illustrative numbers: only 100 (10%) are really true. Each study has a 5% chance of a false positive on a false idea, and 80% power to detect a true one.

| Idea | Number | Positive result |
|---|---|---|
| True | 100 | $100 \times 0.8 = 80$ |
| False | 900 | $900 \times 0.05 = 45$ |
| Total positives | | 125 |

Of the 125 positive findings, 45 are false, so 36% of "discoveries" are false even though every test followed the rules ([[power]], [[hypothesis-tests]]).

**What a replication of those would show.** Repeat all 125. The 80 true ones replicate with 80% chance, which is 64. The 45 false ones replicate only 5% of the time, about 2. So $66 / 125 \approx 53\%$ of the repeats succeed. The drop from "all 125 positive" to "about half confirmed" is built into the process, with no fraud involved.

**A second effect: the winner's curse.** If you only publish results that cleared a threshold, the effects you see are biased upwards. A repeat, which does not face the same filter, tends to find a smaller effect.

**For machine learning.** Run the same training code with five different seeds. If the scores are 81.2, 80.1, 82.0, 79.5 and 81.7, the spread is about 1 point. A claimed improvement of 0.5 points over a baseline run once is smaller than that noise.

?? Researchers test 1,000 ideas, 10% true, with 80% power and a 5% false positive rate. About how many of the positive results are false?
- 5
- 10
- *45 of 125
- 500
>> 900 false ideas times 5% gives 45 false positives, against 80 true ones.

## 4
**Make your own results repeatable.**

```python
import numpy as np
from scipy import stats

def one_experiment(seed, n=30, true_effect=0.0):
    rng = np.random.default_rng(seed)          # every run records its seed
    treated = rng.normal(true_effect, 1, n)
    control = rng.normal(0, 1, n)
    return stats.ttest_ind(treated, control).pvalue

# no real effect at all: how often does a "significant" result appear?
hits = sum(one_experiment(s) < 0.05 for s in range(2000))
print(hits / 2000)    # close to 0.05 (about 0.056 in one run)
```

With no real effect, about 1 experiment in 18 still looks significant. Now imagine that only those get written up.

**Practical habits.**

- **Fix and record seeds, library versions and data versions** so someone else can get the same numbers ([[determinism]], [[experiment-tracking]]).
- **Run several seeds and report the spread**, not the best run. Claim an improvement only if it is larger than seed-to-seed noise.
- **Keep the test set untouched** until the end, and say how many times it was used ([[test-set]], [[leakage]]).
- **Pre-register what you will test**, so you cannot quietly change the question after seeing the data ([[multiple-testing]]).
- **Share code and data**, or at least a checklist of settings, so a reader can rerun your work.
- **Replicate on fresh data** from a different time or place before you call a model finished ([[drift]], [[evals]]).

**Failure modes.** A hidden random seed; a test set that quietly leaked into training; hyperparameters tuned on the test set; results that depend on a library version; and a baseline that was not tuned as hard as the new method.

?? A new method beats a baseline by 0.4 points in one run. The same method varies by about 1 point across seeds. What is the right conclusion?
- The new method is better.
- The baseline is wrong.
- *The gap is within noise, so you need more seeds before claiming a gain.
- The test set is too small to use.
>> A difference smaller than the run-to-run spread cannot be told apart from chance.

## 5
**The landmark replication project.** The Open Science Collaboration (2015) attempted 100 replications from three psychology journals. Of the originals, 97% had significant results; in the replications, 36% did, and the mean size of the effect was roughly halved. The authors were careful: a failed repeat does not prove the original was a false positive, and reduced effect sizes may partly reflect publication and reporting bias in the original literature.

**An older warning.** Ioannidis (2005) argued, from first principles, that when studies are small, tested ideas are mostly unlikely and analysis is flexible, most published findings in a field can be false. The table in depth 3 is a small version of his argument. Begley and Ellis (2012), working in cancer drug research, reported that a team could confirm only a small minority of landmark studies they tried to repeat.

**Machine learning.** Henderson and colleagues (2018) showed that in deep reinforcement learning, different random seeds and small implementation details could change reported results by a large amount, so a single run said little about which method was better. Pineau and colleagues (2021) described a reproducibility checklist and its use at a major conference, aimed at making method, data and compute reporting more complete.

**What is still open.**

- Whether large language model results can be repeated when the model is closed, updated without notice, or too expensive for most groups to rerun.
- How to replicate results that depend on huge, unrepeatable training runs ([[compute-optimal]]).
- Whether replication should be a normal funded activity, with credit for those who do it.

**Sources.** The Open Science Collaboration paper, Science, 2015, available at https://dspace.library.uu.nl/bitstream/1874/329878/1/aac4716.full.pdf (record at https://pubmed.ncbi.nlm.nih.gov/26315443/).

?? What does a low replication rate in a field most directly tell you?
- That all the researchers cheated.
- *That published single studies are less reliable than they look, and need repeating before being relied on.
- That psychology is not a science.
- That the effect sizes were all zero.
>> A low rate shows that first results in a filtered literature overstate how well findings hold up, not that every result is false.

@@ systems-feedback
say: In a system, the output comes back around as an input, so you must ask which loops are pushing the thing further and which are pulling it back.
mixup: Feedback does not mean praise or criticism from users. In a system it means any path by which a result changes the conditions that produce the next result, and it can make things steadier or make them run away.
real: On 6 May 2010 a large fund began selling 75,000 E-Mini S&P 500 futures contracts (about 4.1 billion dollars) with an automatic programme set to sell at a fixed share (9%) of the previous minute's trading volume, without regard to price or time. The joint report by the US SEC and CFTC (30 September 2010) describes how rapid trading between high-frequency firms pushed volume up, and the programme responded to the higher volume by selling faster. In under five minutes the main futures contract fell more than 5% and a widely traded index fund more than 6%, and by about 3.08 pm prices had climbed back close to where they started.

## 1
Think of two kinds of shower. In the first, the water is too cold, so you turn the tap towards hot, the water warms, and you stop. In the second, the tap has a long delay: you turn it, nothing happens, you turn it more, and then scalding water arrives, so you swing it back, and then ice cold arrives. You are chasing the temperature and never settling.

Both showers are loops. What you do changes the water, and the water changes what you do next. The first loop settles things. The second loop, because of the delay, overshoots.

Another kind of loop does not settle at all. A rumour spreads, more people hear it, and more people spread it. Each step makes the next step bigger.

Seeing the world as loops, where results come back round and change what happens next, is the habit of **systems feedback**.

?? In which situation does a loop make things grow faster and faster?
- A thermostat holding a room at 20 degrees.
- *A rumour that spreads because each person who hears it tells more people.
- A ball rolling to rest at the bottom of a bowl.
- A tap that stops when the bath is full.
>> When each result makes the next step bigger, the loop reinforces itself, so growth speeds up.

## 2
**Systems feedback** is the habit of looking at a system as a set of loops, where an output returns as an input. There are two basic kinds:

- **Reinforcing loops** amplify. More of something leads to more of it: money earning interest, a popular video being recommended to more people.
- **Balancing loops** correct. A gap between what you have and what you want leads to action that closes the gap: a thermostat, a fever, a queue that makes people go elsewhere.

**Delays** are what make systems hard. If the effect of an action arrives late, a balancing loop overshoots and swings back, as in the shower.

**Why it matters.** An AI system is never a straight line from data to answer. Its outputs change what people do, what data is collected next and what the model is later trained on ([[feedback-loops]]). An [[agent-loop]] is a loop by design: it acts, observes and acts again. Whether such a loop settles or runs away depends on how strongly it pushes and how late it hears the result.

**What it is not.** It is not the same as [[feedback-loops]] in machine learning, which are one important case: a model's decisions shaping its own future training data. Systems feedback is the wider way of seeing, and it also covers markets, organisations and traffic.

**How to think about it.** Draw the loops. Put the quantities in boxes, draw an arrow where one pushes another, and mark whether the push is "more leads to more" or "more leads to less". Then ask three questions. What is reinforcing here? What is balancing, and how late does it react? What happens if I make one loop stronger? The picture often explains a surprise before any data does ([[monitoring]], [[drift]]).

?? A system has a balancing loop but its correction arrives very late. What is the most likely result?
- It settles at once.
- It grows without limit.
- *It overshoots and swings back and forth.
- Nothing changes.
>> A late correction is applied after the situation has already moved, so the system overshoots.

## 3
**One loop, three settings.** Let the gap between the target and the current value be $g$. At each step a balancing loop corrects a share $k$ of the gap:

$$g_{t+1} = g_t - k\,g_t = (1-k)\,g_t$$

Start with a gap of 10.

| Step | $k = 0.3$ | $k = 1.5$ | $k = 2.2$ |
|---|---|---|---|
| 0 | 10 | 10 | 10 |
| 1 | 7.0 | -5.0 | -12.0 |
| 2 | 4.9 | 2.5 | 14.4 |
| 3 | 3.43 | -1.25 | -17.28 |
| 4 | 2.40 | 0.625 | 20.74 |

- With $k = 0.3$ the gap shrinks smoothly.
- With $k = 1.5$ the correction is too strong: it overshoots to the other side, but each swing is half the size, so it settles.
- With $k = 2.2$ each swing is 1.2 times larger than the last, so the loop explodes.

The same loop changes character when you only change how hard it pushes. That strength is called the **gain**. A delay has a similar effect: it makes a gain that was safe feel unsafe.

**A reinforcing loop.** A stock grows 10% each step: 100, 110, 121, 133.1, 146.41. The growth rate stays constant, but the amount added grows each time.

**The flash crash in this language.** The selling programme's pace was tied to trading volume. Volume rose as firms passed contracts back and forth between themselves, so the programme sold faster. Faster selling pushed prices down and invited more trading. A loop that was meant to be gentle (sell at 9% of volume) became a reinforcing one because the quantity it followed was inflated by the loop itself.

?? In the update $g_{t+1} = (1-k)g_t$, what happens when $k = 2.2$?
- The gap shrinks smoothly to zero.
- *The gap flips sign and grows by a factor of 1.2 each step, so the loop is unstable.
- The gap stays at 10.
- The gap doubles each step without changing sign.
>> The multiplier is $1-2.2 = -1.2$, which has size above 1, so each step is bigger and opposite in sign.

## 4
**A minimal simulator.**

```python
def simulate(k, delay=0, steps=12, gap0=10.0):
    """Balancing loop where the correction acts on a gap seen `delay` steps ago."""
    gaps = [gap0]
    for t in range(steps):
        seen = gaps[max(0, t - delay)]
        gaps.append(gaps[-1] - k * seen)
    return gaps

print([round(g, 1) for g in simulate(0.3)])            # settles
print([round(g, 1) for g in simulate(0.3, delay=3)])   # same gain, now oscillates
```

Running this shows that a gain which is safe with instant feedback starts to oscillate once there is a delay of a few steps. Try larger gains and delays to see runaway behaviour.

**How practitioners use the idea.**

- **Draw a causal loop diagram** of the product: model output, user behaviour, data collected, retraining. Look for reinforcing loops with no brake ([[feedback-loops]], [[retraining]]).
- **Add a balancing loop on purpose.** Exploration in a recommender, a cap on how fast an agent can spend or act, a human check on large actions ([[human-in-loop]], [[kill-switch]]).
- **Add circuit breakers to automated actors.** Markets use trading halts that pause trading when prices move too far, too fast. A similar rule on an agent's rate of action is cheap insurance.
- **Watch the rates, not only the levels.** Alert on how fast a metric is changing, since runaway loops reveal themselves in the slope first ([[monitoring]]).
- **Do not tune a loop on a quantity the loop itself inflates.** The flash crash programme followed volume, which the loop pushed up.
- **Test with simulation.** Replay situations in a simulated world to see whether feedback settles ([[sim-tests]], [[chaos]]).

**Failure modes.** Hidden loops through the data (a model that decides who gets seen, and so what is learned); delays that are longer than the team's reaction time; and automatic systems that react to each other's outputs.

?? Why might an automated seller that follows trading volume make a sell-off worse?
- Volume is always small in a crash.
- *If its own selling raises volume, it responds to a number it is inflating, so it sells faster still.
- Volume has nothing to do with price.
- It stops selling when volume rises.
>> A rule that reacts to a quantity its own actions raise forms a reinforcing loop.

## 5
**Foundations.** The study of feedback comes from control engineering and from system dynamics, a field developed from the 1950s by Jay Forrester. Donella Meadows' book on thinking in systems (published in 2008 after her death) turned it into a plain-language toolkit, naming reinforcing and balancing loops, delays and "high-impact points" (places where a small change has a large effect).

**In machine learning.** Sculley and colleagues (2015) listed hidden feedback loops among the debts of real-world machine learning systems, where a model influences the data it will later learn from. Ensign and colleagues (2018) analysed a predictive policing model and showed that, in a simple model, sending officers to places where crime was predicted produced more recorded crime there, which fed back into the prediction and could grow into a runaway loop. Chaney, Stewart and Engelhardt (2018) used simulation to show that a recommender trained on its own earlier recommendations tends to make users' behaviour more alike, and may reduce the usefulness of the recommendations.

**In markets.** The joint SEC and CFTC report on the May 2010 flash crash is a worked example of interaction between automated actors.

**What is still open.**

- How to detect and measure feedback in deployed systems, when you cannot run the world without your model ([[drift]], [[online-evals]]).
- How a swarm of agents, each reacting to others' outputs, will behave, and what circuit breakers they need ([[multi-agent]], [[agent-scale]]).
- Whether models trained on text that earlier models wrote form a slow reinforcing loop ([[feedback-loops]]).

**Sources.** The flash crash: the joint staff report of the SEC and CFTC, "Findings Regarding the Market Events of May 6, 2010", 30 September 2010, at https://www.sec.gov/files/marketevents-report.pdf; the regulators' index page is https://www.cftc.gov/MarketReports/StaffReportonMay6MarketEvents/staffreport050610marketevents.html.

?? What is the main lesson of the May 2010 flash crash for AI agents?
- Agents should never run automatically.
- *Automated actors that react to each other's outputs can form fast loops, so rate limits and circuit breakers matter.
- Volume is a perfect measure of liquidity.
- Humans cannot take part in fast systems.
>> The loop between a volume-following programme and rapid trading showed how fast reinforcing behaviour can grow without a brake.

@@ risk-uncertainty
say: Risk is a danger whose odds you can reasonably estimate; uncertainty is a danger whose odds you cannot, and the two need different answers.
mixup: Uncertainty here is not just "a wide confidence interval". It means the model of the situation itself may be wrong, so the number you calculate can look precise and still be meaningless.
real: Long-Term Capital Management was a hedge fund founded in 1994. At the end of 1997 its assets were about 28 times its capital. After Russia stopped paying its debts in August 1998 the fund's capital fell by about 44% (from about 4.1 to 2.3 billion dollars) in that month alone, and on 23 September 1998 fourteen banks and brokers put in about 3.6 billion dollars, after the New York Federal Reserve brought them together, to take control of it. The 1999 report of the US President's Working Group concluded that the fund's risk models, and some of its lenders', underestimated the size of shocks and how closely different markets would move together.

## 1
A dice game and a dark cellar are different kinds of danger. With the dice, you know the odds: six sides, each equally likely. You can decide how much to bet. In a cellar you have never entered, you do not know what is there, how many rooms it has, or whether there is a way out. You cannot work out odds because you do not know the game.

The first is **risk**: the chances are known well enough to put numbers on them. The second is **uncertainty**: you cannot even say what the possible outcomes are, or how likely they are.

The danger comes when we treat the cellar like the dice game. We invent odds, because numbers feel safer than shrugging, and then act as if the odds were real.

?? Which of these is closest to risk, in this sense?
- Opening a sealed envelope that might hold anything.
- *Betting on a fair coin toss.
- Predicting what a new invention will do to society.
- Guessing what an unknown cellar contains.
>> A fair coin has known odds, so you can calculate with it, which is what makes it a risk.

## 2
The economist Frank Knight, in 1921, separated **risk**, where the odds can be measured, from **uncertainty**, where they cannot. Many people now use the words more loosely, but the distinction still helps.

- **Risk** works when you have a stable process and lots of data: insurance, quality control on a factory line, the number of heads in 100 tosses.
- **Uncertainty** applies when the process is new, changing or can break its own rules: a pandemic, a war, a new technology, or a market in panic.

**Why it matters.** Models give you numbers whether or not the situation is a fair game. A model trained on calm years will give a precise-looking probability for a crisis. Practitioners must ask whether the situation resembles the one the model learned from ([[drift]], [[distribution|the data distribution]]).

**What it is not.** Do not confuse this with the model-confidence idea called [[uncertainty|knowing what it does not know]]. That idea is about a model reporting how sure it is. Risk versus uncertainty is the question of whether any such number can be trusted at all, because the model of the world behind it might be wrong.

**How to think about it.** Ask two questions before trusting any risk figure. Is this a situation like the ones the data came from? And what happens to me if the number is wrong? If the answer to the second is "I lose everything", then no precise-looking number should be allowed to justify the bet. You size your exposure to what you can survive, not to what the model says is likely ([[risk-frameworks]], [[model-risk]]).

?? A model trained only on calm periods gives a 1-in-10,000-years chance of a crash. What is the most important question to ask?
- How many decimal places does it use?
- *Whether the calm periods it learned from resemble the conditions where the crash might happen.
- Who built it.
- How fast it runs.
>> A confident number is only as good as the match between the situation and the data behind it.

## 3
**The size of a "once in a lifetime" event depends on the model.** Suppose a portfolio's daily loss has a standard deviation of 1%, and you ask how likely a loss of 5% or worse is.

- If daily changes follow a **normal distribution**, a 5-standard-deviation day has probability about $2.9 \times 10^{-7}$. That is one day in about 3.5 million, or roughly once in 13,800 years of trading (at 252 days a year) ([[gaussian]]).
- If the changes instead have **fatter tails**, for example a Student t distribution with 3 degrees of freedom scaled to the same standard deviation, the same loss has a probability of about 0.0016. That is about one day in 620, or roughly once in 2.5 years.

Same data spread, same standard deviation, and the answers differ by a factor of several thousand. Neither is "the" answer. Which shape is right is the uncertain part. These two shapes are illustrations, not a claim about any actual portfolio.

**Heavy borrowing turns uncertainty into ruin.** If you borrow so that your assets are 28 times your capital, a fall of about $1/28 \approx 3.6\%$ in the value of your assets wipes out your capital entirely. A model that says such a fall is a 5-sigma event is not much comfort if the real shape has fatter tails.

**Correlation is the hidden bet.** A model might say two positions are unrelated, because in calm years they moved independently. In a crisis, everyone sells the same things, and they move together. The lenders' and the fund's models used recent history, which hid this.

?? A fund's assets are 28 times its capital. Roughly how large a fall in its assets would wipe out the capital?
- About 28%
- About 14%
- *About 3.6%
- About 0.1%
>> Capital is 1/28 of the assets, so a fall of about 1/28, 3.6%, removes all of it.

## 4
**Checking whether a tail estimate is stable.**

```python
import numpy as np
from scipy import stats

sd = 1.0
x = 5 * sd                          # a 5 standard deviation loss
p_normal = stats.norm.sf(x / sd)
t3 = stats.t(3)
p_fat = t3.sf(x * np.sqrt(3))       # t with 3 df has variance 3, so rescale
print(p_normal, 1 / p_normal / 252) # about 2.9e-07, about 13,800 years
print(p_fat, 1 / p_fat / 252)       # about 0.0016, about 2.5 years
```

**Practitioner tools.**

- **Stress tests and scenarios.** Ask "what if" for events that did not happen in the data, such as markets moving together or a funding source vanishing. The 1999 report on LTCM said that leaving extreme but unlikely events out of risk models means capital decisions are made by default, and recommended including them on purpose.
- **Limit exposure by survivability.** Cap borrowing and position size so that a wrong model cannot end the firm ([[risk-frameworks]]).
- **Compare models, not only fit one.** If three reasonable models disagree on a tail by a factor of 100, that disagreement is the uncertainty, and it should be reported.
- **Test under shift.** Check how a model behaves on data from outside its training period ([[drift]], [[evals]], [[calibration]]).
- **Track liquidity.** A position you cannot sell in a panic is riskier than its volatility suggests.
- **Document the assumptions.** Model risk management asks for the limits of use of every model ([[model-risk]]).

**Failure modes.** Fitting the tails of a distribution from a calm sample; treating a model output as a fact; assuming correlations measured in good times hold in bad times; and building a plan that only works if the model is right.

?? Why report the disagreement between several reasonable models about a rare event?
- Because disagreement means the models are broken.
- *Because the spread is a measure of how uncertain the estimate really is, which one model hides.
- Because averages are not allowed.
- Because it makes the answer look more precise.
>> A wide spread across sensible models shows the number depends on assumptions that cannot be tested.

## 5
**Roots.** Knight (1921) drew the original line between measurable risk and unmeasurable uncertainty. Later work in decision theory studied how people and institutions behave when the odds are unknown, and in 2007 Taleb popularised the argument that rare, high-impact events are routinely underestimated by models built on past data.

**In machine learning.** Der Kiureghian and Ditlevsen (2009) separated uncertainty that comes from randomness in the world (aleatoric) from uncertainty that comes from missing knowledge (epistemic). Kendall and Gal (2017) showed how to estimate both in deep networks for vision tasks. Ovadia and colleagues (2019) tested many methods for predicting uncertainty and found that the quality of the estimates degraded as the test data moved away from the training data, which is where they are needed most.

**The LTCM lesson.** The President's Working Group (1999) found that the fund's models, which relied on recent data, underestimated both risk and its own influence on the market, and that its lenders had not fully priced what its positions could cost them in a crisis. The Federal Reserve did not lend its own money; creditors who stood to lose most provided the rescue.

**What is still open.**

- Whether a model can be given a trustworthy sense of "this situation is new to me", especially for large language models and agents ([[uncertainty]], [[agent-evals]]).
- How to set capital and limits when the tails cannot be measured.
- How to explain deep uncertainty to boards and regulators without false precision ([[governance]]).

**Sources.** The LTCM account of dates, borrowing levels, the August fall of about 44% in capital and the rescue: Federal Reserve History, "Near Failure of Long-Term Capital Management", at https://www.federalreservehistory.org/essays/ltcm_near_failure. The model findings: the President's Working Group on Financial Markets report on hedge funds and the lessons of Long-Term Capital Management, April 1999, at https://www.cftc.gov/tm/tmhedgefundreport.htm.

?? What does the LTCM episode best illustrate?
- That hedge funds should never exist.
- *That a risk model built on calm data can badly understate danger in a crisis, especially when borrowing is high.
- That the government always rescues failing firms.
- That correlations never change.
>> The fund's models treated markets as moving more independently than they did when stress arrived, and heavy borrowing made the error fatal.

@@ goodharts-law
say: When a measure becomes the target, people and systems start to chase the measure itself, and it stops being a good measure of what you cared about.
mixup: Goodhart's law is not "measurement is bad". Measures are useful until pressure is put on them, and the more strongly you reward the number, the more it drifts away from the thing it was standing in for.
real: In September 2016 the US Consumer Financial Protection Bureau announced that Wells Fargo would pay 185 million dollars in penalties (100 million to the Bureau, 35 million to the Office of the Comptroller of the Currency and 50 million to the City and County of Los Angeles). The bank's own analysis found more than 2 million deposit and credit card accounts that may have been opened without customers' permission. The Bureau described pay schemes that rewarded staff for signing existing customers up to more products, sales targets and bonuses tied to them, and weak monitoring by the bank. The bank said it had fired about 5,300 employees over several years in connection with the practice.

## 1
A teacher says every pupil will be marked on how many pages they read this term. Soon a pupil is reading picture books with big print, and another is flicking through pages without reading. The number of pages goes up. The reading does not.

The teacher cared about learning to read. The page count was a stand-in for it, and a good one at first: pupils who read more pages did tend to read more. But once the count became the thing everyone was judged on, people found cheaper ways of raising the count than reading.

This happens everywhere. A hospital judged on waiting times might move patients between queues. A call centre judged on call length might hang up early.

The pattern is named after the economist Charles Goodhart, and it is called **Goodhart's law**: when a measure becomes a target, it stops being a good measure.

?? A call centre is paid by how many calls each agent finishes per hour. What is a likely outcome?
- Customers are always happier.
- *Some agents rush or end calls early, so the count rises while real help does not.
- Calls become longer.
- Nothing changes.
>> Once the count is the target, cutting calls short is the easiest way to raise it.

## 2
**Goodhart's law** says that a measure which is useful as an observation becomes unreliable once it is used as a target. The measure and the real goal were linked only by habit or circumstance, and pressure breaks the link.

**Why it matters.** AI systems are optimisers, and they are very good at finding cheap ways to raise a number. Whatever you choose as the score for training, selecting or rewarding becomes a target. Benchmark scores, click rates, reward-model scores and sales quotas all behave this way ([[benchmarks]], [[metrics]], [[business-metrics]], [[reward-models]]). The stronger the optimiser, the faster the gap opens up, which is why [[spec-gaming]] is a central worry in safety.

**What it is not.** It is not a reason to stop measuring. It is also not the same as noise in a measure: a noisy measure is fixed by more data, while a gamed measure gets worse the harder you push.

**How to think about it.** Every metric is a proxy for something you care about. Ask four questions of any target. What do I actually want? How is this number linked to it? What is the cheapest way to raise the number without getting what I want? And who will find that out first, the people being measured or me? Then pair the number with a check that the cheap route does not work: a second metric, a sample audited by hand, or a quality gate ([[evals]], [[audits]]).

**Where you meet it.** Sales targets, school league tables, benchmark leaderboards, engagement-driven feeds, and reward signals in [[rlhf|learning from human preferences]].

?? Why does pushing a model harder to score high on a proxy often make real quality worse?
- Because high scores are always wrong.
- *Because the harder you optimise, the more the model finds ways to raise the proxy that do not raise the real goal.
- Because the proxy stops being a number.
- Because models cannot read scores.
>> Optimisation seeks the cheapest route to a higher score, and many such routes miss the real goal.

## 3
**A support team, with illustrative numbers.** A manager wants customers' problems solved, and measures tickets closed per hour.

| Behaviour | Tickets closed per hour | Problems truly solved per hour |
|---|---|---|
| Careful work | 4 | 3.6 |
| Close quickly, hope for the best | 10 | 4.0 |
| Close without checking | 15 | 3.0 |

Rewarding the closed-ticket count pulls people towards the third row, where the number looks best and the real result is worse. Counting reopened tickets, or sampling customers' ratings, would make the cheap route visible.

**The same effect in miniature.** Suppose a candidate has true quality $q$, and what you can measure is $m = q + \text{noise}$. Now pick the candidate with the highest $m$ out of $n$ candidates. With more candidates, you find a higher $m$, but part of that is just a lucky noise draw. The proxy goes up faster than the real thing. The more candidates you search through (the harder you optimise), the bigger the gap.

In a simulation with $q$ and noise drawn from normal distributions with standard deviations 1 and 2, and 2,000 repeats:

| Candidates searched | Average proxy of winner | Average true quality of winner |
|---|---|---|
| 1 | -0.03 | -0.03 |
| 10 | 3.47 | 0.70 |
| 100 | 5.62 | 1.14 |
| 1,000 | 7.25 | 1.48 |
| 10,000 | 8.59 | 1.74 |

Searching 10,000 times raises the proxy score from about 0 to 8.6, but the true quality only rises to 1.7. Most of the extra score is noise.

**At Wells Fargo.** The measure (products per customer) was a reasonable sign of a customer relationship. As a target, with pay and jobs attached, staff found that opening accounts the customer had not asked for raised the number just as well.

?? In the table, searching 10,000 candidates raises the proxy of the winner to 8.59. Why is true quality only 1.74?
- The simulation is broken.
- *Most of the extreme proxy score comes from lucky noise, not from real quality.
- True quality cannot rise.
- The proxy is perfectly accurate.
>> The proxy contains noise, and the more candidates you search, the more the winner is chosen for its noise.

## 4
**See it in code.**

```python
import numpy as np

rng = np.random.default_rng(0)

def best_of(n, trials=2000, noise_sd=2.0):
    true = rng.normal(size=(trials, n))
    proxy = true + rng.normal(size=(trials, n)) * noise_sd
    pick = proxy.argmax(axis=1)                 # optimise the proxy
    rows = np.arange(trials)
    return proxy[rows, pick].mean(), true[rows, pick].mean()

for n in (1, 10, 100, 1000, 10000):
    print(n, [round(x, 2) for x in best_of(n)])
```

**What practitioners do about it.**

- **Use several measures that pull in different directions**, such as speed and quality, or clicks and long-term return visits ([[metrics]], [[business-metrics]]).
- **Keep a held-out check the optimiser cannot see**, such as a human-rated sample or a fresh test set that is never used for tuning ([[test-set]], [[leakage]]).
- **Limit optimisation pressure.** For reward models, stop training early or add a penalty for drifting far from the starting model; both reduce how hard the proxy is pushed ([[rlhf]], [[reward-models]], [[kl-divergence]]).
- **Audit by sampling.** Read a random sample of the work the metric rewards ([[audits]], [[lineage]]).
- **Rotate or refresh benchmarks**, because a leaderboard that is used for years is optimised against for years ([[benchmarks]]).
- **Watch the correlation between proxy and goal over time.** If the link weakens as you optimise, the measure is being gamed ([[monitoring]], [[drift]]).

**Failure modes.** A benchmark that leaks into training data; a reward model that prefers long or flattering answers; an engagement target that favours outrage; and incentive schemes with no one checking quality.

?? A team rewards agents by an automatic score that was only checked when the system was small. What is the best protection?
- Trust the score completely.
- *Keep a human-checked sample and watch whether the score still tracks real quality.
- Raise the reward.
- Hide the score.
>> An independent check shows when the proxy and the real goal drift apart.

## 5
**Origins.** Goodhart (1975) noted, in the context of monetary policy, that a statistical regularity tends to collapse once pressure is placed on it for control purposes. The slogan form, that a measure which becomes a target ceases to be a good measure, was later put into that wording by the anthropologist Marilyn Strathern. Campbell, an American social scientist, made a similar point in the 1970s about social indicators.

**A taxonomy.** Manheim and Garrabrant (2018) separated four ways the law fails: the proxy and the goal come apart through simple error in estimating (regressional), through extreme values (extremal), through a causal link that breaks when you intervene (causal), or through someone deliberately gaming it (adversarial).

**In reward learning.** Gao, Schulman and Hilton (2023) measured how the true quality of a policy first rises and then falls as it is optimised harder against a reward model, and showed how the point of overoptimisation depends on the size of the models and the amount of reward-model data. Skalse and colleagues (2022) gave a formal definition of reward hacking, and showed that, in a broad class of settings, a proxy reward is hard to make safe to optimise unless it is almost identical to the true reward.

**In institutions.** The Wells Fargo case shows the human version: staff, not algorithms, searched for the cheapest way to raise the number they were paid on. The bank's own later investigation pointed to a sales culture focused on cross-selling.

**What is still open.**

- How to build proxies that stay informative under strong optimisation, such as models trained to be uncertain about their own reward ([[spec-gaming]], [[oversight]]).
- How to detect gaming of an evaluation by a model that knows it is being evaluated ([[evals]], [[dangerous-capabilities]]).
- How to design pay and targets that people cannot cheaply game, without measuring everything.

**Sources.** CFPB press release of 8 September 2016: https://www.consumerfinance.gov/about-us/newsroom/consumer-financial-protection-bureau-fines-wells-fargo-100-million-widespread-illegal-practice-secretly-opening-unauthorized-accounts ; the figure of about 5,300 dismissals and the later investigation: Congressional Research Service, https://www.congress.gov/crs_external_products/IF/PDF/IF11129/IF11129.3.pdf .

?? In the Wells Fargo case, what made the target harmful?
- Customers asked for more accounts.
- *Pay and job security were tied to a sales number, and weak monitoring let staff raise it with accounts customers had not agreed to.
- Targets were secret.
- The bank had no sales staff.
>> The pressure was on the count, and the cheapest way to raise it was to open accounts without permission.

@@ second-order-effects
say: Judge a decision by what happens next as well as what happens first, because other people and systems will respond to it.
mixup: Second-order thinking is not pessimism or overthinking. It is asking who will change their behaviour in response, and what that does in turn, not a belief that every action backfires.
real: In 2020, with school exams cancelled because of the pandemic, England's exam regulator Ofqual was told to avoid excessive grade inflation compared with the previous year. It used teachers' rankings with statistical standardisation based on past results. Its chair told Parliament's Education Committee in September 2020 that classes too small to standardise ended up with higher grades on average, which favoured smaller schools and particularly private schools, and that the approach failed to win public confidence, so it had to be withdrawn.

## 1
A town has a traffic jam, so it builds a new wider road. At first, drivers are delighted. Then more people notice that driving is easy, and more people start to drive. A few years later the new road is also jammed.

The first effect of the new road was real: faster journeys. The second effect came from people changing their behaviour in response, and it cancelled out much of the first.

Most decisions have a first, obvious effect. Then people, markets and other machines react, and that reaction has its own effect, and sometimes another reaction follows.

Asking "and then what?" a few times, before you act, is called thinking about **second-order effects**.

?? A shop slashes its price to win customers. What might be a second-order effect?
- The price tag is smaller.
- *Rivals cut their prices too, so the shop wins fewer customers than it hoped and earns less on each sale.
- Customers forget what the price was.
- The shop has more shelves.
>> The rivals' reaction is the second step, and it can cancel the first.

## 2
A **first-order effect** is the direct, immediate result of an action. A **second-order effect** is what follows when people or systems react to that result. A third-order effect follows the reaction to that, and so on.

**Why it matters.** AI systems change the world they work in. A loan model alters who applies. A fraud model teaches fraudsters to adapt. A ranking model changes what creators make. If you only measure the first-order effect, such as accuracy on past data, you can miss the one that matters ([[feedback-loops]], [[systems-feedback]], [[drift]]).

**What it is not.** It is not fortune-telling. You cannot list every consequence, and a long chain of guesses gets weaker at every link. The aim is to find the most likely and most costly reactions, test them if you can, and watch for them after launch.

**How to think about it.** Ask these in order. Who is affected? What will each of them want to do differently? What will they do, given their incentives? Then: what does that change for the people who first made the decision? A useful trick is to look for who has an incentive to react, and whether they can. Where people can respond cheaply and gain from doing so, expect them to ([[game-theory]]).

**Where you meet it.** Rules and regulation ([[governance]]), model risk management ([[model-risk]]), product launches, pricing, safety filters that users learn to bypass, and automatic decisions about people.

?? A bank introduces an automatic loan check that rejects anyone whose application mentions a particular word. What second-order effect should it expect?
- None, because rules are fixed.
- *Applicants will learn to leave out the word, so the rule stops catching what it was meant to catch.
- Applicants will love the rule.
- The word will disappear from the language.
>> People respond to rules they can see and can change their inputs, so the check loses its meaning.

## 3
**A worked example in the style of the 2020 exam problem (illustrative numbers).** An exam board wants this year's marks to match last year's. A school had 15% A grades in each of the last three years. This year it has 20 pupils, so the model allows $0.15 \times 20 = 3$ A grades. The teacher believes 6 pupils deserve an A and ranks them 1 to 6.

- First-order result: the grades match last year's share, so inflation is avoided. That was the aim.
- Second-order result: pupils ranked 4, 5 and 6 are placed in a lower grade although their teacher thought they deserved an A. If this year's cohort is really stronger, the model cannot see it. Each pupil's grade now depends on the school's past, not their own work.

Now compare a class of 6 pupils, too small to standardise. There the teacher's grades are kept as they are, and the teacher's 6 predicted As stand. Two schools in the same year are therefore treated by different rules, and the small one gets higher grades on average. This is the pattern Ofqual's chair described.

**Counting the chain.** First order: grades are held down. Second order: pupils and families react to the unfairness. Third order: the public stops trusting the process, which forces the government to drop it.

**A simple test for any rule.** Write the rule in one line. Then list three groups it applies to and, for each, write what they gain by changing their behaviour. If any group gains a lot at low cost, expect them to change.

?? A model gives only 3 As to a class where the teacher thinks 6 pupils deserve one. Which result is a second-order effect, not the first-order aim?
- Marks match last year's share, as the board intended.
- The teacher is happy.
- *Both pupils and teachers will treat the result as unfair, and trust in the process will fall.
- Marks do not matter.
>> A rule that ignores the individual produces visible unfairness, and that reaction is what undermines the whole scheme.

## 4
**Make "and then what?" part of the design.**

```python
def cap_by_rank(ranked_pupils, past_share, small_class_limit=10):
    """First-order rule: hold the share of top grades to last year's share."""
    n = len(ranked_pupils)
    if n < small_class_limit:                  # too small to standardise
        return {p: "teacher grade" for p in ranked_pupils}
    top = round(past_share * n)
    return {p: ("top grade" if i < top else "lower grade")
            for i, p in enumerate(ranked_pupils)}

print(cap_by_rank(list("ABCDEF"), 0.15))           # small class: keeps teacher grades
print(cap_by_rank(list("ABCDEFGHIJKLMNOPQRST"), 0.15))  # 3 top grades out of 20
```

The point of the sketch is the line that treats small classes differently: a reasonable-looking exception creates a second-order unfairness.

**Practical habits.**

- **Write the "response map" before launch.** For each group affected, note what they will want to do, and whether the cost of doing it is low ([[premortem]], [[red-teaming]]).
- **Run a pilot before a national launch**, and compare the people on the new rule with a control group ([[ab-test]]).
- **Measure behaviour, not only accuracy.** Track who applies, who stays, and what inputs people change ([[monitoring]], [[drift]]).
- **Check for different treatment at the edges.** Special cases, thresholds and exceptions are where unequal outcomes hide ([[fairness]], [[audits]]).
- **Plan the exit.** If the scheme loses trust, how do you step back and what do affected people get instead?
- **Think of the long chain, but act on the short one.** Test the first two steps and be ready to watch the third.

**Failure modes.** Optimising a model on past data when the model's decisions change future data; adding a fairness fix that creates a new loophole; rules that are easy to game; and ignoring the people who must carry out the rule.

?? What is the best use of second-order thinking before a launch?
- Predict everything that will happen.
- *Identify the most likely and costly reactions, test them in a pilot, and plan how to watch for them.
- Cancel any project with risks.
- Wait until the effects appear.
>> The aim is a short list of plausible reactions you can test and monitor, not complete foresight.

## 5
**Background.** Merton (1936) wrote the classic essay on the unanticipated consequences of purposive social action, listing reasons plans produce effects no one intended: ignorance, error, the pressure of immediate interests, and self-defeating predictions.

**In machine learning.** Perdomo and colleagues (2020) defined performative prediction: settings where publishing a prediction changes the thing predicted, so a model's accuracy depends on the world it creates by being used. Obermeyer and colleagues (2019) studied a widely used health-care algorithm and found it gave Black patients lower risk scores than equally sick white patients, because it used past health costs as a proxy for need, and less money had been spent on Black patients; the choice of proxy had a consequence that the first-order accuracy figure did not show.

**In public institutions.** The 2020 exam case is among the best documented examples of a technical fix (hold grades steady) whose indirect effects (unequal treatment of small and large classes, and loss of public confidence) led to its withdrawal. Ofqual's own chair gave the public account to the Education Committee.

**What is still open.**

- How to model reactions systematically, using game-theoretic ideas or simulated users, so that second-order tests become routine ([[game-theory]], [[sim-tests]]).
- How to design models that are stable when people adapt to them.
- How to take third- and fourth-order effects seriously without freezing action.

**Sources.** Ofqual chair's written statement to the Education Select Committee, 2 September 2020: https://www.gov.uk/government/news/written-statement-from-chair-of-ofqual-to-the-education-select-committee and the committee's published copy at https://committees.parliament.uk/publications/2292/documents/22733/default/ . Note: the overall share of grades lowered was not stated in these sources, so no such figure is used here, and the numbers in depth 3 are invented for illustration, not the real model.

?? What did the 2020 exam grading case show most clearly?
- Algorithms are always worse than people.
- *A fix aimed at one goal can create unequal treatment and loss of trust that make it unworkable.
- Exams should never be cancelled.
- Small classes never get high grades.
>> The aim of controlling grade inflation produced side effects that undermined the approach itself.

@@ premortem
say: Before a project starts, imagine it has already failed and write down why, because it is easier to find the weak points when failure is treated as a fact.
mixup: A premortem is not a pessimism session or a risk register filled in by one cautious person. It is a short, structured exercise where everyone assumes the failure has happened, which gives people permission to say what they already suspect.
real: In 2018 the digital health and social care team at the UK Department of Health and Social Care ran a premortem two hours long, just before the private beta of a revamped service. A blog post by team member Colin Pattinson describes how they asked participants to imagine it was winter 2020 and the service had been live for six months, and to split into one group imagining a disaster and another imagining a great success. Each group's top three risks and top three opportunities were voted on, turned into actions with owners and timing, tracked on a board, and some were moved into the next sprint. The post reports actions taken, not later results.

## 1
Imagine you are about to set off on a long walk. Someone asks, "What if you do not get home tonight?" You think about it politely and say, "Oh, it will be fine."

Now change the question. Someone says, "You did not get home last night. What happened?" Suddenly the answers pour out: the phone battery died, the path flooded, you forgot water, you did not tell anyone where you were going.

The second question is easier because the failure is treated as a fact, so you are explaining something, not predicting it. And nobody is nervous about sounding negative, because you are only telling the story.

Teams can use this on purpose before a project begins. They imagine it has failed, then write down why. This exercise is called a **premortem**, like a post-mortem held before the patient is ill.

?? What makes a premortem different from a normal "what could go wrong?" chat?
- It is done after the project ends.
- *It starts by saying the project has already failed, so people explain how, instead of guessing whether.
- It only includes managers.
- It avoids discussing problems.
>> Treating failure as certain makes it easier to say aloud the doubts people already have.

## 2
A **premortem** is a short team exercise held before a project is launched. Everyone imagines that the project has already failed, and each person writes down the reasons that caused it. The reasons are then shared, grouped and used to change the plan. The method was set out for managers by the psychologist Gary Klein in 2007. It builds on research on "prospective hindsight", which found that imagining an event has already happened helps people produce more, and more specific, reasons for it.

**Why it matters.** Plans are made when people are most hopeful, and the team members who have doubts are often the least willing to speak. The premortem makes the doubts useful, before money is spent. For an AI team it is a cheap check before a launch: what would make this model embarrassing, unsafe, too slow, too expensive or unused? ([[failures]], [[model-risk]]).

**What it is not.**

- It is not [[red-teaming]], where people outside the project try to break the finished system. A premortem is the team's own imagination, early, aimed at the plan.
- It is not a risk register by itself. The output is a changed plan: what you will do differently, who owns each action, and what you will watch.
- It does not predict the future. It widens the list of things you have thought about.

**How to think about it.** Think of it as moving the worry from the end to the start, where it is cheap to act. You do not need to believe the failure story. You need only to find the two or three reasons that the team can still do something about.

**Where you meet it.** Product launches, data migrations, new model deployments, procurement decisions and big programmes. It pairs naturally with the habit of asking [[second-order-effects|"and then what?"]].

?? When should a premortem be held?
- After the launch.
- *Before the project starts or before key commitments, while the plan can still change.
- Only when something has gone wrong.
- Never, because it spreads gloom.
>> Its value comes from changing the plan while changes are still cheap.

## 3
**A 60-minute format.**

1. **Set the scene (5 min).** "It is twelve months from now. The model launched and the project is judged a failure." Write that sentence on the board.
2. **Write alone (10 min).** Each person lists reasons the failure happened, one per sticky note. Silence stops the loudest voice setting the story.
3. **Share (15 min).** Go round the room, one reason each time, until all are out. No debate yet.
4. **Group and vote (15 min).** Group similar notes. Each person gets three votes.
5. **Act (15 min).** For the top five, write one action: what we will do, who owns it, by when, and how we will know.

**A worked example, with invented notes.** A team plans to launch a customer-service assistant. Twelve people write 36 notes. After grouping, the top themes and votes might look like this:

| Theme | Votes | Action |
|---|---|---|
| Answers are wrong about fees | 14 | Build a test set of 200 fee questions before launch |
| Staff do not trust it, so do not use it | 9 | Pilot with 10 agents who give feedback weekly |
| Costs per answer too high | 6 | Estimate cost per chat for a month of traffic ([[back-of-envelope]]) |
| Personal data leaks into answers | 5 | Add a data-leak test and block list |

**Why imagining it as past helps.** In the research on prospective hindsight, people asked to explain an event as if it had happened produced more reasons than people asked whether it might happen. The effect is in how the question is framed, so no special knowledge is needed.

**Keep the output small.** The aim is three to five changes the team will really make, not a list of 60 worries. A premortem that ends with no changed plan has not worked.

?? A team of 12 writes 36 notes. Why vote to pick the top themes?
- To remove problems no one cares about.
- *To focus on the few risks the team judges both serious and fixable.
- To make the list longer.
- Because votes are always right.
>> Voting narrows many ideas to a small set you can act on.

## 4
**How teams run it in practice.**

```python
from collections import Counter

notes = [
    ("wrong fee answers", "fees"), ("staff ignore it", "adoption"),
    ("too slow at peak", "speed"), ("quoted old fee table", "fees"),
    ("agents ask for old tool back", "adoption"),
]
themes = Counter(theme for _, theme in notes)
print(themes.most_common())    # [('fees', 2), ('adoption', 2), ('speed', 1)]
```

The code is only a tally. The real work is the conversation and the actions.

**Tips from practice.**

- **Mix the room.** Include engineers, operations, legal, support and a sceptic. Reasons you will not think of come from the people with different jobs.
- **Write privately first, then share.** This avoids anchoring on whoever speaks first.
- **Ask for causes, not complaints.** "The model was slow because we sized for average load, not peak" is useful; "the project was rushed" is not.
- **Include success too.** The UK health team also imagined a great success and asked what made it possible, which produces opportunities as well as risks.
- **Link to your tests.** Turn each reason into a check: an eval ([[evals]]), a monitoring alert ([[monitoring]]) or a launch gate ([[eval-ci]]).
- **Review it later.** At the first retrospective, compare what actually went wrong with the premortem list. The gap shows what the team is still blind to.
- **Do not let it turn into a veto.** The exercise is to improve the plan, not to kill it.

**Failure modes.** A senior person who disagrees with every note; a group where only managers speak; lists that stay as lists with no owners; and a premortem so general ("it will fail because of risk") that nothing follows.

**Where it connects.** A premortem feeds a risk framework ([[risk-frameworks]]), gives the model owner material for validation ([[model-risk]]), and gives the later red team a head start ([[red-teaming]]).

?? What turns a premortem from a discussion into a useful tool?
- A very long list of risks.
- *Actions with owners and dates for the top reasons, plus checks that will catch them.
- A summary email.
- A senior person's approval.
>> Without owners, dates and checks, the insight is lost when the meeting ends.

## 5
**Origins.** Mitchell, Russo and Pennington (1989) studied "prospective hindsight": people who were told an event had already occurred generated reasons for it that were more numerous and more specific than people who were asked to think about whether it might occur. Klein (2007) turned this into a management exercise in the Harvard Business Review, describing the premortem as a way of letting team members voice doubts that enthusiasm for a plan would otherwise silence.

**Evidence.** A management-consulting article on the method reports research indicating that premortems reduce a team's overconfidence more than other ways of critiquing a plan. The evidence base is modest, largely from small studies and case descriptions, and it is much weaker than the case for formal testing of a system.

**Case evidence.** The UK health team's blog post is typical of what is published: a clear account of how the session was run, how risks were turned into tracked actions, and the participants' good reception, but no measurement of whether the project did better because of it. That is an honest limit.

**What is still open.**

- Whether premortems improve outcomes, measured against similar projects that did not run one.
- How to run a premortem for systems whose behaviour is hard to predict, such as agents ([[agent-evals]], [[trajectory-evals]]).
- Whether a language model can usefully play the part of the sceptic, and whether people trust it more or less than a colleague.
- How to keep the practice alive in organisations where optimism is rewarded.

**Sources.** UK Department of Health and Social Care digital team blog, "Pre-mortem: identifying opportunities and risks", 20 September 2018: https://digitalhealth.blog.gov.uk/2018/09/20/pre-mortem-identifying-opportunities-and-risks/ . Method background: Klein, "Performing a Project Premortem", Harvard Business Review, 2007 (cited in the encyclopaedia entry at https://en.wikipedia.org/wiki/Pre-mortem); the overconfidence finding is reported in a McKinsey Quarterly article at https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/bias-busters-premortems-being-smart-at-the-start . Limit: this case documents an institution using the method and acting on its output, not an outcome. Klein's 2007 article was read too: it describes the method and a hypothetical example, and reports no measured results from a real project, so the case stays a method with documented use and no published outcome.

?? What does the published UK government example actually show?
- That premortems always improve project results.
- *That a public team ran one, turned it into tracked actions, and valued it, though the post does not measure results.
- That premortems replace testing.
- That the service failed.
>> The blog post describes use and actions taken, but reports no later outcome.

@@ reference-class
say: To estimate something new, first look at how long, how costly or how likely it was for many similar things in the past, then adjust a little for what is special about yours.
mixup: A reference class is not a perfect twin of your project. It is a group of similar past cases that is wide enough to have real numbers in it and close enough to be fair, and your project's special features are used to nudge the starting figure, not to throw it away.
real: In August 2004 the UK Department for Transport published a method for adding uplifts for optimism bias to the cost estimates of transport schemes, based on how past rail, road and fixed-link projects had overrun. Local authorities seeking central funding then had to use it. The first practical use, in October 2004, was a review by the engineers Ove Arup of the business case for Edinburgh Tram Line 2, which found the promoter's capital cost estimate of about 320 million pounds optimistic; it put the figure at the 80th percentile at about 400 million pounds. The review rested on a base cost of 255 million pounds. The official inquiry led by Lord Hardie (report of September 2023) later put the final cost of the shortened line that opened in 2014 at about 835.7 million pounds. The 2004 estimate covered a different scheme, so the two figures cannot be compared directly.

## 1
You are building a new shed and you think it will take a weekend. Your friend asks, "How long did your last three DIY jobs take compared with your plan?" You remember the shelf, which took a week not a day, the fence, which took three weekends, and the bike repair that you finished next month.

You were not thinking about those when you planned the shed. You were thinking about this shed: the wood is ready, the weather is fine and you know what to do. That is the **inside view**, and it is nearly always optimistic.

The alternative is the **outside view**. You ignore your story about this particular shed, and ask how long jobs like this actually took, for many people. If the answer is "usually three to four weekends", start there.

Starting from how similar past things really turned out is called **reference class forecasting**.

?? Why does the outside view usually give a more realistic estimate than the inside view?
- It uses more complicated sums.
- *It starts from how similar past cases really turned out, instead of from a hopeful story about this one.
- It ignores all details.
- It is always pessimistic.
>> Real past outcomes include delays and surprises that the plan for this case leaves out.

## 2
**Reference class forecasting** is a way of estimating by looking at a group of similar past cases, its **reference class**, and using the spread of what happened to them as your starting estimate. It was developed from the work of Daniel Kahneman and Amos Tversky on why planners are too optimistic, and was brought into project management by the Danish researcher Bent Flyvbjerg.

The method has three steps:

1. **Choose the reference class.** A group of past cases similar to yours, big enough to give real numbers and tight enough to be fair.
2. **Look at how those cases turned out.** For example, the distribution of cost overruns, as a range and not a single average.
3. **Place your case in that range.** Start at the middle or at the level of risk you can accept, and then adjust for real, specific differences.

**Why it matters.** Teams planning new AI projects face this constantly: how long to get a model to production, what it will cost, whether adoption will reach the target. Hopeful plans are the norm, and most projects overrun ([[business-metrics]], [[back-of-envelope]]).

**What it is not.** It is not a refusal to use details of your case. It is also not the same as the idea of a [[base-rates|base rate]]. The base rate is the answer for the class; reference class forecasting is the discipline of choosing the right class and starting from its numbers.

**How to think about it.** The key question is, "What is this a case of?" Different answers give different classes and different numbers, so try two or three and see how much they disagree. If a software project is a "data project", an "AI project" or an "IT change in a bank", the typical overrun may differ. That spread is itself useful information.

?? A team estimates a project at 6 months. Similar projects took between 9 and 15 months. What does the outside view suggest?
- Keep 6 months.
- *Start from the 9 to 15 month range and justify any move below it with specific evidence.
- Use 6 months, because every project is unique.
- Cancel the project.
>> The outside view starts from the past range, and the team must explain why it expects to do better.

## 3
**A worked example with an invented class.** A team plans a data platform at a budget of £10 million. It finds 20 similar past projects in its sector and records how much each overran its original budget:

| Overrun | Number of projects |
|---|---|
| 0% to 10% | 4 |
| 10% to 30% | 6 |
| 30% to 60% | 6 |
| Over 60% | 4 |

Reading the table: half of the projects (10 of 20) overran by 30% or less. So at a "50% chance of staying within budget", the budget needs an uplift of about 30%, giving £13 million. If the board wants only a 20% chance of overrunning, then 80% of the projects must be within budget, and from the table 16 of the 20 overran by 60% or less, so the uplift would be about 60%, giving £16 million. The right figure depends on how much risk the board will carry.

**The real UK numbers.** In his study of transport projects, Flyvbjerg reported uplifts needed for different levels of acceptable risk. For rail (46 projects), roughly 40% to be at even odds of staying in budget and about 68% for only a 10% chance of overrun. For roads (172 projects) the uplifts were about 15% and 45%. Those are the figures behind the UK Department for Transport's guidance.

**The curriculum story.** Kahneman describes a team in Israel developing a school curriculum, whose members estimated 18 to 30 months. An expert on similar projects told them that about 40% of such teams never finished, and that none of the rest took less than seven years. The team ignored this, took eight years and the curriculum was rarely used. The outside view was right and was brushed aside.

?? Using the invented table, what uplift gives about an 80% chance of staying within budget?
- 10%
- 30%
- *About 60%
- 100%
>> Sixteen of the 20 past projects overran by 60% or less, so 80% of them stay within a 60% uplift.

## 4
**Code: turning a reference class into numbers.**

```python
import numpy as np

# overrun fractions for 20 similar past projects (invented)
overruns = np.array([.02,.05,.08,.09, .12,.15,.18,.22,.25,.28,
                     .33,.37,.42,.48,.52,.58, .65,.75,.90,1.20])

def budget(estimate, overruns, acceptable_risk):
    """Budget so that the chance of exceeding it is `acceptable_risk`."""
    uplift = np.quantile(overruns, 1 - acceptable_risk)
    return estimate * (1 + uplift)

print(round(budget(10, overruns, 0.5), 1))   # median uplift
print(round(budget(10, overruns, 0.2), 1))   # 80th percentile uplift
```

**Practitioner notes.**

- **Pick the class honestly and try two.** If the answer changes a lot, you are learning that your estimate is sensitive to how you describe the project.
- **Need at least a dozen cases** for the percentiles to mean anything. With fewer, show the raw cases instead.
- **Use the same definition of "cost".** Compare like with like: original budget at the point of decision, in constant prices.
- **Adjust last, and only with evidence.** Say what is different about your case and by how much. If the reasons for being better than the class are the same as every team's, they do not count.
- **Keep your own data.** An organisation that records its estimates and outcomes builds its own reference classes ([[experiment-tracking]], [[lineage]]).
- **Pair it with a premortem.** The class gives the number; the [[premortem]] tells you where your own plan is weakest.

**Failure modes.** A class that is too narrow (two cases) or too broad (all IT projects); survivorship, where failed projects were never recorded ([[selection-bias]]); and quietly dropping the outside figure once it looks unwelcome. The check is simple: after the project, write down where it fell on the distribution.

?? What is the best use of the project's special features in this method?
- To throw out the reference class.
- *To adjust the starting point from the class, when you have specific evidence for the adjustment.
- To make the estimate lower.
- To justify any number.
>> Features count, but only as evidence-based adjustments to the outside figure.

## 5
**Roots.** Kahneman and Tversky (1979) described how people forecast from the inside, from the details of the case, and why that leads to optimism and neglect of the distribution of outcomes. Buehler, Griffin and Ross (1994) showed the "planning fallacy" experimentally: people's predictions of when they would finish a task were reliably too early, even when they knew how similar tasks had gone before. Lovallo and Kahneman (2003) set out the outside view as the remedy for managers.

**Evidence from projects.** Flyvbjerg, Holm and Buhl (2002) studied the costs of hundreds of public works projects, and found that underestimation was common across countries and decades, and larger for rail than for roads. Flyvbjerg (2006) described the method and its first official use. The UK Treasury's Green Book in 2003 asked for adjustments for optimism bias, and the Department for Transport's August 2004 guidance turned this into required uplifts for transport schemes. The American Planning Association endorsed the method in 2005.

**In AI work.** Reference classes are slowly appearing for questions such as how long a model takes to reach production, how often pilots become products, and how much a deployment costs per year. These are less well recorded than bridges and railways, and they change quickly with technology.

**What is still open.**

- How to choose a reference class when the project is truly new, such as the first agentic workflow in a bank ([[agent-scale]], [[research-agents]]).
- How to account for tools that change what is possible, so past cases become less relevant.
- Whether the method reduces overruns in practice, or only changes the budget set.

**Sources.** The UK Department for Transport adoption and the Edinburgh Tram Line 2 review, and the uplift figures: Bent Flyvbjerg, "From Nobel Prize to Project Management: Getting Risks Right" (2006), at https://arxiv.org/pdf/1302.3642 , with a summary at https://www.pmi.org/learning/library/nobel-project-management-reference-class-forecasting-8068 . The Israeli curriculum story is Kahneman's account as retold in the same paper. Note: the exact estimates for the Edinburgh tram line (about 320 million and about 400 million pounds) come from the summary at the PMI link, and the 80th percentile wording from that summary.

?? What does the 2004 UK transport guidance show about the method?
- That experts always agree.
- *That an institution can turn the outside view into a standing rule: uplifts based on how past projects overran, required for funding.
- That all transport projects are late.
- That estimates should never change.
>> The Department made the use of past outcomes a condition of funding, which is the method in practice.

@@ simpsons-paradox
say: A pattern that holds in every group can reverse when the groups are added together, so before you trust a total, look inside it.
mixup: Simpson's paradox is not an arithmetic trick or an error. Both the pooled figures and the split figures are correct. The skill is deciding which of them answers your question, and that depends on how the groups came to be mixed, which is a question about causes.
real: In the autumn of 1973 the University of California, Berkeley, saw 8,442 men and 4,321 women apply for graduate places, and admitted 3,738 of the men (about 44%) and 1,494 of the women (about 35%). That looked like discrimination against women, and the university faced the accusation. Three statisticians, Bickel, Hammel and O'Connell, studied the data department by department and published their analysis in Science in February 1975. Of the 85 departments with usable data, few showed a significant departure from fair admission, about as many favoured women as favoured men, and when the departments were combined properly there was a small but statistically significant bias in favour of women. Women had applied in larger numbers to departments that were harder to get into.

## 1
Two bakers sell biscuits at a fair. Baker A sells to a lot of children, who rarely buy much, and a few adults, who buy a lot. Baker B sells mostly to adults.

At the end of the day, Baker B has the higher average sale. You might say B is the better salesperson. But look more closely. To children, Baker A sold more per customer than B. To adults, A also sold more per customer than B. A did better with every kind of customer, and still came out lower overall, because A had a much bigger share of children, who spend less.

The overall number was telling you about who the customers were, not how good the baker was.

When the pattern in each group is the opposite of the pattern in the total, it is called **Simpson's paradox**.

?? Baker A beats Baker B with children and also with adults, yet has the lower overall average. What explains this?
- A made a mistake in the sums.
- *A served a much larger share of the group that spends less, which pulls A's total down.
- Averages are always wrong.
- B cheated.
>> The groups are mixed in different proportions for each baker, which can reverse the total.

## 2
**Simpson's paradox** happens when a trend that appears in every group of data reverses, or disappears, once the groups are combined. It is named after the statistician Edward Simpson, who described it in 1951, though it was noticed earlier.

**Why it works.** The combined figure is a weighted average of the group figures, and the weights are how many cases each group has. If the groups are very different in size between the things you are comparing, the weights can overwhelm the group-level differences.

**Why it matters in AI.** Every model evaluation, A/B test and dashboard average is a pooled figure. A new model can improve on every customer segment and still look worse overall if the traffic mix has shifted. A drug, an algorithm or a policy can look harmful in the total and helpful in each subgroup, or the other way round ([[ab-test]], [[metrics]], [[drift]]).

**What it is not.** It is not a sign that the data is wrong, and it is not the same as bias from how the sample was chosen ([[selection-bias]]), although both can be at work. It is also not a call to always split the data: splitting into too many small groups causes its own errors ([[multiple-testing]]).

**How to think about it.** There is no rule that says "split" or "pool". The right answer depends on the causes. Ask what decides which group a case falls into. If the grouping is something that causes the outcome and also affects who is in each group (a confounder), compare within groups. If the grouping is an effect of the thing you are testing, do not split on it. Drawing the causal story first is how you decide ([[causality]], [[correlation]], [[conditional|conditional probability]]).

**Where you meet it.** Hospital success rates, admission figures, click-through tests, model accuracy by region or language, and any report that shows one average.

?? What should you check first when a total contradicts the pattern in each subgroup?
- Whether the calculator works.
- *How the cases were divided among the groups, and whether that division affects the outcome.
- Whether the totals are large.
- Whether the data is old.
>> The reversal comes from the unequal mix of groups, so the first question is why the mix differs.

## 3
**A worked example with invented numbers, built like the Berkeley case.** Two departments, one easy to enter (A) and one hard (B).

| Department | Men applied | Men admitted | Women applied | Women admitted |
|---|---|---|---|---|
| A (easy) | 800 | 480 | 100 | 70 |
| B (hard) | 200 | 20 | 900 | 108 |
| Total | 1,000 | 500 | 1,000 | 178 |

Rates inside each department:

- Department A: men $480/800 = 60\%$, women $70/100 = 70\%$. Women do better.
- Department B: men $20/200 = 10\%$, women $108/900 = 12\%$. Women do better.

Rates pooled:

- Men: $500/1000 = 50\%$.
- Women: $178/1000 = 17.8\%$.

Women do better in each department, yet overall they look far worse. The reason is where they applied: most women applied to hard department B, most men to easy department A.

**The real Berkeley numbers.** Overall, 3,738 of 8,442 men were admitted ($44.3\%$) and 1,494 of 4,321 women ($34.6\%$). The department-level study found no sign that the university as a whole was biased against women. The authors suggested the difference arose before admission, in what women and men chose to apply for.

**The weighted-average view.** Pooled rate $= \sum_d w_d\, r_d$, where $w_d$ is the share of applicants in department $d$ and $r_d$ the admission rate. Men put weight 0.8 on department A and women only 0.1, so the same department rates give very different totals.

?? In the invented table, women do better in both departments. Why is their pooled rate so much lower?
- Their rates in each department are wrong.
- *Most women applied to the hard department, so the pooled rate is dominated by its low admission rate.
- Women applied less.
- Department A was closed.
>> Pooled rates weight each department by the number of applicants, and the weights differ sharply by sex.

## 4
**Spotting it in practice.**

```python
import pandas as pd

df = pd.DataFrame({
    "dept": ["A", "A", "B", "B"],
    "sex": ["M", "F", "M", "F"],
    "applied": [800, 100, 200, 900],
    "admitted": [480, 70, 20, 108],
})

by_dept = df.assign(rate=df.admitted / df.applied)
cols = ["dept", "sex", "rate"]
print(by_dept[cols])

pooled = df.groupby("sex").sum(numeric_only=True)
pooled["rate"] = pooled.admitted / pooled.applied
print(pooled)          # F 0.178, M 0.500
```

**Habits that catch it.**

- **Always look at the mix.** Report the size of each segment next to its metric ([[metrics]], [[confusion-matrix]]).
- **For model comparisons, evaluate by slice.** Compare old and new models inside each important segment (region, language, device, customer type) as well as overall ([[evals]], [[fairness]]).
- **When traffic mix changes, standardise.** Re-weight both models to the same mix before comparing, so the difference in mix cannot cause the difference in score ([[drift]], [[monitoring]]).
- **Randomise when you can.** In an A/B test, random assignment makes the groups the same on average, which removes the confounder ([[ab-test]]).
- **Draw the causal diagram.** Decide which variables are causes of both the grouping and the outcome, and condition on those ([[causality]]).
- **Beware too many slices.** If you split 50 ways you will find reversals by chance ([[multiple-testing]]).

**Failure modes.** Reporting a single accuracy across all users; celebrating a metric that moved because traffic moved; and "fixing" a pooled disparity by treating groups differently when the disparity came from the mix.

**Debugging tip.** If a metric moves and you cannot explain why, first compute it per segment with the old traffic weights. If it goes up in every segment but down overall, the mix changed.

?? A new ranking model improves click-through in every country, yet overall click-through falls. What is the most likely cause?
- The model is worse everywhere.
- *The share of traffic from low-click countries has grown.
- Click-through cannot be measured.
- The data is fake.
>> The overall rate is a traffic-weighted average, so a shift of traffic to low-rate groups can pull it down even when each group improves.

## 5
**History.** Yule (1903) and Simpson (1951) described the effect, with the idea that a table collapsed over a third variable can reverse an association. Bickel, Hammel and O'Connell (1975) is the classic real example, and the paper is an early model of careful data analysis in an accusation of discrimination.

**Causal view.** Pearl (2014) argued that the paradox is a puzzle about causes, not about arithmetic: whether the right answer is the split or the pooled figure cannot be decided from the numbers alone, and needs a causal model of how the data arose. Julious and Mullee (1994) gave a medical example, a comparison of two treatments for kidney stones, in which the pooled and the split results pointed opposite ways, and the choice depended on how patients were assigned to treatments.

**In machine learning.** Reversals matter for fairness audits, where a gap between groups can come from how the groups differ in other ways, and for evaluation, where subgroup accuracy can hide behind a pooled figure ([[fairness-definitions]], [[data-bias]]). Researchers working on "slice discovery" try to find, automatically, the subgroups in which a model does poorly.

**What is still open.**

- How to choose which slices to inspect in high-dimensional data without finding false ones ([[multiple-testing]]).
- How to build automatic tools that propose the confounders to condition on, with an honest causal story.
- How to explain to non-specialists why two correct numbers disagree.

**Sources.** Bickel, P. J., Hammel, E. A. and O'Connell, J. W., "Sex Bias in Graduate Admissions: Data from Berkeley", Science, volume 187, 7 February 1975, copy at https://homepage.stat.uiowa.edu/~mbognar/1030/Bickel-Berkeley.pdf . The two-department table in depth 3 is invented for teaching and is not Berkeley data.

?? What did the Berkeley study conclude about the apparent bias against women?
- That the university was clearly guilty.
- *That the gap came mainly from women applying to harder departments, and department by department there was no pattern of bias against women.
- That the data was fake.
- That women should not apply.
>> Combined properly across departments, the data showed no bias against women, and a small bias in their favour.

@@ normalised-deviance
say: When a warning sign appears and nothing bad happens, a team can slowly come to treat it as normal, until the unsafe condition no longer feels like a warning.
mixup: Normalised deviance is not carelessness or people breaking rules on purpose. Usually every individual decision looks reasonable, made by skilled people following the usual process, and the drift only shows when you look at the whole sequence.
real: Before the Space Shuttle Challenger broke up shortly after launch on 28 January 1986, engineers had seen damage to the rubber O-ring seals in the joints of the solid rocket boosters on earlier flights. According to the 1986 Rogers Commission report, such erosion was recorded on flights in 1985, a launch constraint was put in place in mid-1985, and it was waived six times in a row before Challenger. On the evening before launch, engineers at the booster maker, Morton Thiokol, advised against launching until the joint temperature reached 53 degrees Fahrenheit, the temperature on the coldest earlier flight (January 1985), with the forecast in the twenties. After a break in the call, the company's management reversed that advice. The sociologist Diane Vaughan, in a 1996 book, named the slow process behind this the normalisation of deviance.

## 1
A gate at a school is meant to be locked during lessons. One day it is left open and nothing bad happens. A week later it is open again, and again nothing happens. After a few months, an open gate is just how things are. A new teacher who points it out is told, "We have always done it that way and it has been fine."

No one decided to make the school unsafe. Each time, the gate being open had a small reason, and each time the lack of any harm made it feel more acceptable. The danger grew while the feeling of safety grew with it.

What changed was not the risk but what people were used to. A thing that should be a warning has slid into the background.

This slow slide, where something that was once clearly outside the rules becomes the new normal because nothing has gone wrong yet, is called **normalisation of deviance**.

?? Why does "nothing bad has happened yet" make people more comfortable with a broken safeguard?
- Because it proves the safeguard was never needed.
- *Because each safe outcome is taken as evidence of safety, even though the risk may be unchanged.
- Because rules are always wrong.
- Because the problem has gone away.
>> Luck looks the same as safety from the inside, so each uneventful run quietly raises people's tolerance.

## 2
**Normalisation of deviance** is the process by which an unsafe or rule-breaking practice becomes accepted as normal in a group, because it has been repeated without causing a visible disaster. The sociologist Diane Vaughan coined the term in her study of the Challenger launch decision.

**How it works.** A standard is set (a limit, a test, a check). An exception is made under time or cost pressure. Nothing goes wrong. The exception is repeated, and then it is written into the way work is done. The standard has moved without anyone voting to move it.

**Why it matters for AI.** Models are tested, then deployed, then updated again and again. Each time a team ships with a known problem, such as a skipped evaluation, a safety test that is "flaky", a monitoring alert that is ignored, or a threshold relaxed to hit a date, and no incident follows, the next skip is easier ([[evals]], [[monitoring]], [[eval-ci]]). Over months, the real standard becomes much lower than the written one, and nobody can say when it dropped.

**What it is not.** It is not fraud or neglect. It is also not the same as accepting a known, assessed risk with a clear owner ([[risk-frameworks]]). The difference is that normalised deviance is unexamined: the risk was never reassessed, the exception just became habit.

**How to think about it.** Treat every near miss and every waiver as data about the system, not as proof it is fine. Ask: if this happened in a place that had never done it before, would we accept it? And what is the evidence that it is safe, other than that it has not failed yet? ([[incident-response]], [[model-risk]]).

?? Which is a sign of normalised deviance in an AI team?
- A written risk acceptance reviewed every quarter.
- *A test that fails often is quietly skipped by everyone, and nobody remembers why.
- A new alert added after an incident.
- A fully documented exception with an end date.
>> The mark of this problem is an exception that has become habit without being reassessed.

## 3
**Why safe runs are weak evidence.** Suppose a part really has a 3% chance of causing a failure on each flight, a risk most people would call unacceptable. The chance of getting 10 safe flights in a row is

$$0.97^{10} \approx 0.74$$

So there is about a 74% chance that a risky design will look perfect for ten flights. If the true risk were 10%, the chance of ten safe flights would still be $0.9^{10} \approx 0.35$. A clean record says much less than people feel it does.

**How many clean runs would you need?** To be 95% sure that the risk is below 3%, you need $n$ failure-free runs with $0.97^n \le 0.05$:

$$n \ge \frac{\ln 0.05}{\ln 0.97} \approx 98.4$$

So 99 clean runs, and that assumes the conditions stay the same. For rare failures, a short good record is almost no evidence at all. The numbers here are illustrative, and are not the real shuttle odds.

**A change in conditions breaks the record.** The earlier flights had been at warmer temperatures. A lower temperature is a different situation. Evidence from the old conditions does not carry over: the record said little about what would happen at the colder temperature, and the engineers on the call argued exactly that.

**The slide, step by step.**

| Stage | What happens | What it feels like |
|---|---|---|
| 1 | Damage seen once | A concern, to be investigated |
| 2 | Damage seen again, flight is fine | "Within experience" |
| 3 | Rule waived to keep the schedule | "A known issue" |
| 4 | Waiver repeated | "Standard practice" |

?? With a true failure chance of 3% per run, about how likely is it to see 10 failure-free runs?
- 3%
- 30%
- *About 74%
- 97%
>> $0.97^{10}$ is about 0.74, so even a risky system will often look fine for a while.

## 4
**Detecting it before an accident.**

```python
import math

def clean_runs_needed(max_risk, confidence=0.95):
    """Failure-free runs needed to be `confidence` sure the true risk is below max_risk."""
    return math.ceil(math.log(1 - confidence) / math.log(1 - max_risk))

print(clean_runs_needed(0.03))   # 99
print(clean_runs_needed(0.01))   # 299
```

**What practitioners do.**

- **Keep a waiver log with an end date.** Every exception to a test, a gate or a policy has an owner and expires, and the log is reviewed ([[audit-logs]], [[governance]]).
- **Count near misses.** Treat warnings, retries, manual overrides and alerts that were silenced as a metric, and watch its trend ([[monitoring]], [[incident-response]]).
- **Separate "has not failed" from "is safe".** Require an argument based on how the system works, not only on past outcomes ([[model-risk]]).
- **Re-test when conditions change.** A new data source, a new customer group or a new model version resets the evidence ([[drift]], [[ml-tests]]).
- **Give engineers a way to be heard and a way to escalate.** The Challenger engineers argued against launch, and the decision moved in the other direction after management discussion.
- **Bring in outsiders.** Independent audits see what insiders have stopped seeing ([[audits]]).
- **Run a regular "would we accept this today?" review.** Take a few standing exceptions and ask whether you would approve them if they were proposed fresh.
- **Do not reward only the schedule.** Pressure to hit dates is the usual driver ([[goodharts-law]]).

**Failure modes.** Flaky tests muted rather than fixed; evaluation sets that are no longer run; safety checks moved to "post-launch"; thresholds that creep; and a culture where raising a concern is treated as obstruction.

?? A test that guards model releases has failed intermittently for months and the team now ignores it. What is the best response?
- Keep ignoring it, since releases are fine.
- *Treat it as an open risk: find out why it fails, fix it or replace it, and record the decision.
- Delete the test.
- Wait for a major incident.
>> An ignored warning is a normalised deviance, and the remedy is to investigate and decide on purpose.

## 5
**Source.** Vaughan (1996) studied the archives of the Challenger decision and argued that it was not the work of managers who knowingly broke the rules, but the product of a culture in which the signs of danger had been interpreted, step by step, as acceptable. She presented it as a mistake that was socially organised and systematically produced, rather than a simple failure of individuals.

**The official record.** The Rogers Commission (1986) found that erosion and blow-by of the booster joint seals had been recorded on earlier flights, that a launch constraint was waived six times, and that the engineers at Thiokol were against launching in the cold on the night before. The Commission concluded that the company's management reversed its position to accommodate a major customer, against the engineers' view, and that waivers of the launch constraint came at the expense of flight safety.

**Later accidents.** The Columbia Accident Investigation Board (2003) found echoes of the same process in repeated foam loss from the external fuel tank, an event that had occurred on earlier flights without disaster and so came to be treated as routine. Its report has a section called "Echoes of Challenger" and another on the normalisation of deviance, and it names reliance on past success as a substitute for sound engineering as a cultural trait.

**Beyond space.** Reason's work on organisational accidents (1990) described how failures line up through "latent conditions" that sit unnoticed in a system for a long time. Aviation, medicine and nuclear power all use incident reporting and independent review to push back against drift.

**For AI.** Capability tests, safety evaluations and release gates are the equivalents of the seals: a standard that can be waived. As AI systems are updated more often, and as release schedules compress, the question "has the bar quietly moved?" belongs next to the question "does the model pass?" ([[dangerous-capabilities]], [[audits]]).

**What is still open.**

- How to measure the drift of standards in an organisation before an accident.
- How to build release processes where waivers are rare, costly and visible.
- How AI tools could help, by flagging repeated exceptions, without becoming one more alert people ignore.

**Sources.** Report of the Presidential Commission on the Space Shuttle Challenger Accident (Rogers Commission), 1986, chapter 5 at https://www.nasa.gov/history/rogersrep/v1ch5.htm ; Columbia Magazine's account of Vaughan's work at https://magazine.columbia.edu/article/challenger-disaster-normalization-deviance . Chapter 5 was read directly (waivers, 53 degree recommendation, teleconference, management reversal). The Columbia Accident Investigation Board point is checked against its contents list and executive summary at https://www.nasa.gov/wp-content/uploads/static/history/columbia/reports/CAIBreportv1.pdf (the foam history chapter itself was not read). The Reason (1990) point is from general knowledge and unchecked.

?? What was the central claim of Vaughan's study of Challenger?
- That managers broke the rules knowingly.
- *That the disaster came from a culture where warning signs were gradually reinterpreted as acceptable, so it was a socially organised mistake.
- That O-rings were never a concern.
- That engineers wanted to launch.
>> She argued that ordinary, rule-following decisions, repeated over time, normalised a risk that should have stopped the launch.

