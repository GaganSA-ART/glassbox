@@ ai-healthcare
say: AI tools in medicine are already good at narrow jobs such as reading certain scans, but doing well in a test is not the same as helping patients, so each tool needs real-world evidence and safety checks.
mixup: A tool that matches doctors in a study has not been shown to make patients healthier. Accuracy on a set of images is one claim; fewer deaths, fewer missed cancers or less waiting in a real hospital is a different claim, and it needs its own evidence.
real: In April 2018 the US Food and Drug Administration authorised IDx-DR, software that looks at photographs of the back of the eye and says whether a person with diabetes should be referred to a specialist for diabetic retinopathy. It was the first authorised device of its kind to give a screening result without a clinician reading the image, and it was designed for use in ordinary primary care clinics. A later study by Google researchers (Beede and colleagues, 2020) watched a similar system in clinics in Thailand and found that the system's strict image-quality rules turned away photos taken in poorly lit rooms, and that slow connections delayed uploads and the screening queue, a reminder that a tool's accuracy in a lab is not its accuracy on a busy ward.

## 1
Imagine a very keen trainee who has looked at a million X-rays, each one labelled by experts as "healthy" or "not healthy". After all that practice, the trainee gets good at spotting the small patterns that go with a particular problem: a shadow in the lung, a tiny change in the back of the eye.

That is the kind of help AI gives in medicine today. It does not understand you as a person. It does not know your life or what worries you. It is very good at one narrow thing, such as looking at a picture and saying "this one looks like the ones that were abnormal".

So can a computer really read an X-ray? Often, yes, for a specific question, and sometimes about as well as a specialist in a test. Can it decide what is wrong with you? Not on its own. The best use today is as a second pair of eyes that points a doctor to the pictures that need a closer look.

Using AI to read scans, flag risks and speed up the search for medicines is called **AI in healthcare**, or medical AI.

?? What is the safest way to describe what AI does when it reads an X-ray?
- It understands the patient as a whole person.
- *It spots patterns it has learned from many labelled examples and points a clinician to what may need attention.
- It always makes the final decision about treatment.
- It works exactly like a doctor's brain.
>> The tool is trained on labelled images to find patterns for one narrow question, and a clinician stays responsible for the decision.

## 2
**AI in healthcare** (also called clinical AI, medical AI or AI in medicine) means software that learns from data to help with a health task. Most of the tools that regulators have cleared fall into a few groups.

- **Reading images.** X-rays, CT and MRI scans, mammograms, photographs of the eye, and slides of tissue under a microscope ([[medical-imaging]]). These use networks that see ([[vision]]). This is by far the largest group: the US FDA's public list of AI-enabled devices has passed a thousand entries, and most are for radiology.
- **Predicting risk.** Using a patient's records to estimate who might become seriously ill, such as sepsis or a heart problem, so staff can act earlier.
- **Writing and organising.** Language models that draft notes, summarise a consultation or answer questions from the record.
- **Finding medicines.** Models that propose and screen candidate molecules before lab tests ([[drug-discovery]]), and that predict protein shapes ([[protein-folding]]).
- **Personalising care.** Choosing a treatment that suits a patient's genes or history ([[personalised-medicine]]).

**What it is not.** It is not a doctor, and it is not a diagnosis machine that works on any problem. Each tool is built, tested and approved for one task, on one kind of patient, with one kind of equipment.

**How to think about it.** Ask two separate questions about any medical AI tool. First: *does it get the right answer on test cases?* That is accuracy. Second: *do patients do better when it is used?* That is benefit. The first is needed for the second, but does not guarantee it. Everything on this page, from the safety checks to the rules for approval, is about closing the gap between those two questions. The tools build on image recognition ([[vision]]) and on the habit of testing health claims fairly ([[clinical-trial]]).

?? A study shows an AI tool matches radiologists at finding a type of cancer on scans. What is still unknown?
- Nothing; the tool is proven.
- *Whether using it in real clinics leads to better outcomes for patients.
- Whether the scans were digital.
- Whether radiologists exist.
>> Matching experts on test images is accuracy; benefit to patients has to be shown separately, in practice.

## 3
**Why accuracy is not enough: a worked example.** Suppose a tool screens for a condition that 1 in 100 people have. It catches 90% of people who have it (its **sensitivity**) and correctly clears 95% of people who do not (its **specificity**). That sounds excellent. Screen 10,000 people ([[diagnosis-tests]]).

| Group | Number | Flagged by the tool |
|---|---|---|
| Have the condition | 100 | 90 (true alarms), 10 missed |
| Do not have it | 9,900 | 495 (false alarms), 9,405 correctly cleared |

The tool flags $90 + 495 = 585$ people. Only 90 of them are really ill, so a flagged person has about $90/585 \approx 15\%$ chance of having the condition. Most alarms are false, simply because the condition is rare ([[base-rates]]). That is fine if the next step is a cheap, safe second test, and a problem if the next step is surgery.

Notice what changes the answer: not the tool's skill, but how common the condition is in the group being screened. The same tool used on patients who already have symptoms, where perhaps 20 in 100 are ill, would give a flagged person a far higher chance of being truly ill.

**From test to bedside.** A tool usually passes through stages, each asking a harder question.

1. **Development**: does it work on the data it was built from?
2. **External validation**: does it still work on images from other hospitals and other machines?
3. **Prospective study**: does it work on new patients, as they arrive?
4. **Trial**: when clinicians use it, do outcomes improve compared with not using it?

Many tools have only passed the first stage or two.

**A real warning.** Zech and colleagues (2018) trained a model to spot pneumonia on chest X-rays and found it did worse on images from hospitals it had not seen. It had partly learned clues about the hospital and its equipment, not just the disease ([[generalisation]]).

?? In the example, why do most of the 585 flagged people not have the condition?
- The tool is badly made.
- *The condition is rare, so even a small false-alarm rate among the many healthy people produces more false alarms than true ones.
- Doctors ignore the tool.
- The tool only works on half the population.
>> 495 false alarms from 9,900 healthy people outnumber 90 true alarms from 100 ill people.

## 4
**Measuring a diagnostic tool.** The numbers that matter are sensitivity, specificity and the positive predictive value for the population where it will be used ([[confusion-matrix]], [[precision-recall]], [[roc-auc]]). The tool outputs a score; choosing the threshold trades missed cases against false alarms ([[thresholds-signal-detection]]).

```python
import numpy as np

def screen_report(y_true, score, threshold, prevalence=None):
    y_true, score = np.asarray(y_true), np.asarray(score)
    flagged = score >= threshold
    tp = np.sum(flagged & (y_true == 1)); fn = np.sum(~flagged & (y_true == 1))
    fp = np.sum(flagged & (y_true == 0)); tn = np.sum(~flagged & (y_true == 0))
    sens, spec = tp / (tp + fn), tn / (tn + fp)
    p = prevalence if prevalence is not None else (tp + fn) / len(y_true)
    ppv = sens * p / (sens * p + (1 - spec) * (1 - p))   # Bayes: PPV at the stated prevalence
    return dict(sensitivity=sens, specificity=spec, ppv=ppv)

# Always report these per hospital, scanner type, age band and sex, not just overall.
```

**What practitioners check.**

- **External validation** on data from other sites, and a separate **test set** that was never used to tune anything ([[test-set]]). Leakage, such as the same patient appearing in both training and test data, inflates results ([[leakage]]).
- **Subgroups.** Performance by age, sex, skin tone, ethnicity and equipment. Bias in the training data becomes bias in the tool ([[data-bias]], [[fairness]]).
- **Calibration.** If a risk model says 30%, about 30 in 100 such patients should have the event ([[calibration]]).
- **Drift.** New scanners, new protocols or a changing patient mix make a tool worse over time ([[drift]]), so it needs monitoring after launch.
- **Workflow.** Where does the output appear, who sees it, and what do they do? A correct alert that nobody acts on is worth nothing, and too many alerts cause alert fatigue.
- **Explanations and oversight.** Heat maps and other explanations can help a clinician, but they are not proof the model is right ([[explain-predictions]], [[human-in-loop]]).

**Regulation.** In many countries a diagnostic tool counts as a medical device. In the US, the FDA clears or authorises it for a stated purpose. In the EU, medical-device rules apply, and the EU AI Act adds duties for high-risk systems. The UK's MHRA regulates software as a medical device. Because models can be updated, regulators have been developing ways to approve planned changes in advance ([[regulation]], [[model-risk]]).

**Language models.** A model that drafts a summary can also invent a finding that was never in the record ([[hallucination]]). Clinical use needs checking by a person before anything is filed or acted on.

?? Why must a diagnostic AI tool be tested on data from hospitals other than the one that built it?
- Other hospitals have better computers.
- *It may have learned local quirks, such as the scanner or the way images are labelled, that do not carry over.
- Regulators forbid local testing.
- It makes the tool faster.
>> External validation shows whether performance holds up when the equipment and patients differ.

## 5
**Strong results on narrow tasks.** McKinney and colleagues (2020) reported that a model for reading mammograms, tested on data from the UK and the US, did as well as or better than the radiologists in their comparison, and reduced both false alarms and missed cancers in the study sets. Screening trials are now asking the harder question. A large randomised trial in Sweden (the MASAI trial, Lång and colleagues, 2023) found that using AI to support mammogram reading cut the human reading workload by more than 40% while cancer detection stayed at least as good. The trial's final results, reported in 2026, found AI-supported screening no worse than standard double reading on interval cancers, the cancers that appear between screens. Neither is yet a result about long-term survival.

**When results do not carry over.** Wong and colleagues (2021) tested a sepsis prediction model that was widely deployed in US hospitals and found it missed most of the patients who developed sepsis, while raising many alerts. In the field study in Thailand mentioned above, Beede and colleagues (2020) found that a model with excellent lab accuracy created extra work and frustration when the real images were poor. Together these show why prospective evaluation in the setting of use matters.

**Fairness is a clinical matter.** Obermeyer and colleagues (2019) studied a widely used algorithm that decided which patients got extra care. It used past healthcare cost as a stand-in for medical need. Because Black patients tended to have less money spent on them at the same level of illness, the tool underestimated their needs. The fix was to change what the model was asked to predict. It is a clear case of choosing the wrong target ([[goodharts-law]], [[selection-bias]]).

**Foundation models for medicine.** Large models trained on images, records and text are being tested as general assistants ([[foundation-models]]). Early results show promise on question-answering benchmarks, but passing an exam is not caring for a patient, and few have yet been tested in trials with patient outcomes as the measure.

**Drug discovery.** Predicting protein structure (AlphaFold, Jumper and colleagues, 2021) has changed biology research. Whether AI shortens the road to approved medicines is still being measured; the expensive part, proving safety and benefit in people, has not gone away.

Open questions: how to run fast, fair trials of tools that keep changing; how to detect when a tool has gone stale; how to share responsibility between developer, hospital and clinician when something goes wrong; and whether tools can be shown to improve outcomes, not only accuracy.

?? What did Obermeyer and colleagues (2019) find about a widely used care-management algorithm?
- It was far more accurate for Black patients.
- *Using past cost as a stand-in for need led it to underestimate the needs of Black patients.
- It could not read medical records.
- It was withdrawn before anyone used it.
>> The target was a poor proxy for health need, so a tool that looked neutral reproduced an unequal pattern.

@@ ai-industry
say: In industry, AI mostly means models that forecast demand, spot machines about to fail, find defects on a production line, and plan routes and stock, and the gains come from many small, measurable improvements rather than one clever robot.
mixup: Industrial AI is not mainly about humanoid robots or a factory running itself. Most of the value comes from quiet statistical models: a demand forecast, a camera that checks every item, a schedule that wastes less. Data quality and fitting the tool into the daily routine matter more than the model.
real: The M5 forecasting competition, run by Spyros Makridakis and colleagues in 2020, used real sales data from Walmart: more than 40,000 related daily time series for products across stores in three US states. The most accurate entries were built mainly from gradient-boosted decision trees with carefully made features such as recent sales, prices and calendar events, and they beat the simple statistical baselines that many businesses had used for years.

## 1
Think of a corner shop owner. After years behind the counter she knows that more ice cream sells when it is hot, that Saturday is busy, and that nobody buys much on the Tuesday after a bank holiday. She uses that sense to decide how much to order.

Now imagine a shop with 50,000 products and 400 branches. No person can hold all that in their head. So the shop's computer keeps the history of what sold, with the weather, the prices and the holidays, and learns the same sort of patterns. It then suggests how much each branch should order.

That is a lot of what AI does in factories, warehouses and shops. A camera checks every bottle on a production line. Sensors listen to a motor and notice when it starts to sound unhealthy. A program works out the order in which a lorry should visit twenty addresses. Each job is small and specific, and each one saves a little time, waste or money. Added together across a business, the savings are big.

Using models to forecast, inspect, schedule and plan like this is called **AI in industry**.

?? How do shops and factories mostly use AI day to day?
- By replacing every worker with a robot.
- *By using models for specific jobs such as forecasting demand, checking products and planning routes.
- By letting one program run the whole business.
- By chatting with customers only.
>> Most industrial AI is a collection of focused tools that each improve one measurable step.

## 2
**AI in industry** covers the models and optimisation methods used in making, moving and selling things. Four jobs do most of the work.

- **Forecasting demand.** Predicting how much of each product will sell, in each place, next week ([[time-series]]). Forecasts decide how much to make, order and stock, and so affect waste, empty shelves and cash tied up in stock.
- **Predictive maintenance.** Using readings from sensors on motors, pumps and engines to notice that something has started to change, before it fails ([[anomaly]]). Fixing a machine at a planned moment costs far less than an unplanned stop.
- **Visual inspection.** Cameras and image models find scratches, missing parts, wrong labels or bad welds as items go past ([[detection]], [[vision]]). A model can check every item, at the same standard, all day.
- **Planning and routing.** Deciding delivery routes, warehouse picking order, shift rotas and factory schedules. This is mostly optimisation, using solvers that search for the best plan within the rules ([[solvers]], [[scheduling]]).

Others include pricing ([[dynamic-pricing]]), recommendations ([[recommenders]]), and a growing use of language models to read documents such as invoices and supplier emails.

**What it is not.** It is not one system that "runs" a business. Each model answers one question using one kind of data, and a person usually decides what to do with the answer.

**How to think about it.** Each of these jobs turns a prediction into a decision. A forecast of 120 units is worth little until it becomes an order quantity; a flagged defect is worth little until a reject gate acts on it. The questions to ask are: what decision does this support, what does a mistake cost, and how will we know it is working? Forecasts and sensor data are time series. Spotting a failing machine is anomaly detection. Planning a route is optimisation. They are old tools, now supplied with far more data.

?? A forecast says a shop will sell 120 units next week. What makes that forecast useful?
- That it is displayed on a dashboard.
- *That it changes a decision, such as how many units to order, and the cost of being wrong is understood.
- That it is exactly right.
- That it uses a neural network.
>> A prediction has value only through the decision it improves, and forecasts are never exactly right, so the cost of error matters.

## 3
**Turning a forecast into an order: a worked example.** A shop sells on average 100 units of an item per day, with a day-to-day spread (standard deviation) of 20 units. Supplier delivery takes 4 days, and the shop wants to run out of stock on no more than 5% of ordering cycles.

1. **Demand over the lead time**: $100 \times 4 = 400$ units on average.
2. **Spread over the lead time**: daily spreads add as square roots (independent days), so $20 \times \sqrt{4} = 40$.
3. **Safety stock** for a 95% service level uses the z-value 1.645 from the normal distribution ([[gaussian]]): $1.645 \times 40 \approx 66$ units.
4. **Reorder point**: $400 + 66 = 466$. When stock falls to 466, order more.

A better forecast shrinks the spread. If it cut it from 20 to 15, safety stock would drop to $1.645 \times 30 \approx 49$ units: about a quarter less stock on the shelf, for the same service. That is how a modest gain in accuracy becomes money.

**Measuring forecasts.** The simplest honest check is to compare the model with a naive rule such as "same as the same weekday last week". If the model cannot beat that, it is not helping. Keep the most recent weeks as a test, never random days ([[cross-validation]], [[time-series]]).

**A sensor example.** A pump's vibration is normally about 2.0 mm/s, with spread 0.2. A reading of 2.9 is $(2.9-2.0)/0.2 = 4.5$ spreads from normal. That is rare enough to flag for a check ([[anomaly]]).

**Routing in a sentence.** For a lorry visiting 10 addresses there are over 3.6 million possible orders (10 factorial). Solvers use clever search rather than trying them all ([[solvers]], [[search]]).

?? In the stock example, what happens to safety stock if forecasts get more accurate and the daily spread falls?
- It rises.
- *It falls, because less spare stock is needed to cover the same risk of running out.
- It stays the same.
- It becomes negative.
>> Safety stock is proportional to the spread of forecast error, so smaller errors mean less stock held.

## 4
**Forecasting in practice.** The usual recipe for a large product catalogue: build lag features (sales 1, 7 and 28 days ago), rolling averages, price, promotions and calendar flags; train gradient-boosted trees; and judge them against seasonal baselines ([[feature-eng]], [[boosting]]).

```python
import pandas as pd, lightgbm as lgb

df = df.sort_values(["item", "date"])
g = df.groupby("item")["units"]
df["lag7"], df["lag28"] = g.shift(7), g.shift(28)
df["roll7"] = g.transform(lambda s: s.shift(1).rolling(7).mean())   # within each item only
df["dow"] = df["date"].dt.dayofweek
train, valid = df[df.date < "2025-01-01"].dropna(), df[df.date >= "2025-01-01"].dropna()
X = ["lag7", "lag28", "roll7", "dow", "price", "promo"]
m = lgb.LGBMRegressor(n_estimators=400, learning_rate=0.05).fit(train[X], train.units)
naive_err = (valid.units - valid.lag7).abs().mean()      # same weekday last week
model_err = (valid.units - m.predict(valid[X])).abs().mean()
```

Lag features are shifted so that nothing from the future leaks in ([[leakage]]), and the rolling average is worked out within each item, so one product's sales never spill into another's.

**The other three jobs.**

| Job | Typical tools | Common failure |
|---|---|---|
| Predictive maintenance | Anomaly detection on sensor streams, survival models, thresholds from engineers | Few real failures to learn from; alarms for harmless changes |
| Visual inspection | Convolutional or transformer image models, fixed lighting and cameras | A new product, light or camera breaks it ([[drift]]) |
| Routing and scheduling | OR-Tools, MIP solvers; constraint models ([[csp]]) | The model leaves out a real-world rule drivers know about |

Defects are rare, so the data is badly imbalanced ([[imbalance]]); teams often model only "normal" and flag anything different. Track missed defects and false rejects separately, since they cost different amounts ([[cost-sensitive]]).

**Habits that matter.** Keep a person in the loop for exceptions. Log every prediction and what actually happened. Retrain on a schedule and watch for drift after promotions, new suppliers or a changed process. Many projects fail on data plumbing, such as sensor clocks that disagree or product codes that change, long before the model is the problem.

?? Why are forecast features such as "sales 7 days ago" shifted before training?
- To make the model smaller.
- *So the model only uses information that would have been known at the time of the forecast.
- To remove weekends.
- To hide the price.
>> Using values from after the forecast date would leak the answer and make the test look better than reality.

## 5
**What won the forecasting competitions.** The M4 competition (Makridakis, Spiliotis and Assimakopoulos, 2018) found that combining several methods beat any single one, and a hybrid of statistics and a neural network won. In M5 (2020), gradient-boosted trees using many related series did best. The lesson, repeated over decades, is that simple, well-tested methods are hard to beat, and that combining forecasts reliably helps.

**Foundation models for time series.** Several groups have trained one large model on many different series, so it can forecast a new series with no training of its own. Examples include Chronos (Ansari and colleagues, 2024) and TimesFM (Das and colleagues, 2024). They are competitive on some benchmarks and are cheap to try, but how well they beat tuned local models on a specific business's data is still being tested ([[foundation-models]]).

**The bullwhip effect.** Lee, Padmanabhan and Whang (1997) described how small swings in customer demand grow as orders pass up a supply chain, because each firm adds a safety margin and reacts to the one before it. Better shared forecasts are one remedy, and the effect is a reminder that supply chains are systems with feedback ([[supply-chains]], [[feedback-loops]]).

**Where things are heading.** Factories are linking forecasting, inspection and planning so that one adjusts another: an inspection result changes a maintenance plan, which changes the schedule ([[digital-twins]]). Learning-based and solver-based planning are being combined. Language models are being tested as the front end that lets planners ask questions of their own data.

Open problems: telling a real change in demand from noise, forecasting new products with no history, making inspection models survive changes in lighting and parts, giving honest uncertainty ranges and not only single numbers, and measuring the value of a model in money saved instead of error scores.

?? What did the M5 forecasting competition show?
- Neural networks always beat everything else.
- *Gradient-boosted trees with well-made features, trained across many related series, did best on Walmart sales data.
- Forecasting cannot be improved.
- Simple methods were useless.
>> The best entries used tree-based models with lagged sales, price and calendar features.

@@ ai-education
say: AI tutors and writing helpers can explain, quiz and give instant feedback at any hour, but whether they improve learning depends on whether they make you think or think for you.
mixup: An AI that gives you the answer is not the same as an AI that teaches. Studies suggest that unrestricted help can make homework easier and exam results worse, while a tutor designed to ask questions and give hints can help. How the tool is built and used matters more than the fact it is AI.
real: In a study of nearly a thousand pupils at a high school in Turkey, Bastani and colleagues (published 2025) gave one group a plain GPT-4 chat assistant, a second group a version set up to give hints instead of answers, and a third group no assistant, across several maths practice sessions. While the assistant was available, the plain-chat group did far better on practice problems. When it was taken away for an exam, that group did worse than pupils who had never had it, while the hint-giving version largely avoided the harm.

## 1
Picture two helpers sitting beside you while you do a hard maths problem.

The first one takes your pencil and does the problem for you. You copy the answer down. It is quick, and you feel relieved. But the next day you cannot do a similar problem on your own.

The second one asks, "What do you think the first step is?" You try. You get it a bit wrong. They give a hint. You try again and get it. It takes longer and feels harder. But the next day you can do it yourself.

Both helpers are being kind. Only one is teaching. An AI can be either helper, depending on how it is built and how you use it.

So could an AI be a good tutor for you? It can be, when it makes you do the thinking: explaining, quizzing and giving feedback straight away, at any hour, without making you feel silly. What it cannot do is care about you, notice you are having a bad week, or make you want to learn. This use of AI is called **AI in education**.

?? Which kind of AI help is more likely to help you learn?
- One that gives the answer straight away.
- *One that asks questions, gives hints and makes you try first.
- One that writes the whole essay.
- One that never replies.
>> Learning needs effort and feedback; help that removes the effort can remove the learning.

## 2
**AI in education** (AI tutors, AI tutoring, educational AI) covers software that uses models to help people learn. Four kinds are common.

- **Chat assistants and tutors.** A language model ([[language-model]]) that explains an idea, answers follow-up questions, plays the part of a patient teacher or asks you practice questions.
- **Writing helpers.** Tools that suggest improvements to grammar, clarity and structure, or give feedback on an essay.
- **Adaptive practice.** Systems that keep a running estimate of what you know and choose the next exercise to match, much as a recommender picks the next video ([[recommenders]]).
- **Teacher tools.** Help with planning lessons, making quizzes, marking and writing reports.

**What it is not.** It is not a replacement for a teacher, and it is not guaranteed to be correct. Language models can state wrong things in a confident voice ([[hallucination]]), so a tutor needs checking, especially in maths and history.

**What a teacher can do that an AI cannot.** A teacher knows you and your class. They notice when you are puzzled, tired or upset. They set expectations, build a group, and give you a reason to care. They are accountable for what they say. A chat assistant meets you cold each time unless it is given a record of your work, and it does not see your face.

**How to think about it.** Good teaching follows what is known about how people learn: practice, feedback, spaced repetition, and being challenged at the right level ([[education-learning]], [[spacing-testing]]). Judge any AI tool by whether it does those things. A tool that does the work for you feels helpful, but it can skip the effort that makes memory stick. A tool that asks you to explain things back, tests you later and tells you where you went wrong is doing the work of a tutor. The model underneath ([[language-model]]) is the engine; the design around it decides whether learning happens.

?? Why can a chat assistant that does your homework leave you worse off in an exam?
- Exams are unfair.
- *You skipped the effortful practice that builds memory and skill, so you cannot do it unaided.
- Chat assistants cannot do maths.
- The exam is longer.
>> Struggling, trying and getting feedback is how learning is built; handing over the answer removes that.

## 3
**How adaptive practice estimates what you know.** A classic method, Bayesian knowledge tracing (Corbett and Anderson, 1995), keeps a probability that you have mastered a skill and updates it after each answer ([[bayes]]).

Four numbers describe the skill:

- Start: $P(L_0) = 0.30$, the chance you already know it.
- Slip: 0.10, the chance a student who knows it still gets it wrong.
- Guess: 0.20, the chance a student who does not know it gets it right.
- Learn: 0.15, the chance of learning it from one practice attempt.

**You answer the first question correctly.** By Bayes' rule:

$$P(L \mid \text{correct}) = \frac{0.30 \times 0.90}{0.30 \times 0.90 + 0.70 \times 0.20} = \frac{0.27}{0.41} \approx 0.66$$

Then allow for learning from the attempt: $0.66 + (1 - 0.66) \times 0.15 \approx 0.71$.

**You get the next one wrong.**

$$P(L \mid \text{wrong}) = \frac{0.71 \times 0.10}{0.71 \times 0.10 + 0.29 \times 0.80} = \frac{0.071}{0.303} \approx 0.23$$

After learning: $0.23 + 0.77 \times 0.15 \approx 0.35$. One wrong answer pulled the estimate from 0.71 down to 0.35. The system keeps going until the estimate passes a mastery level such as 0.95, then moves you on.

**Why the guess and slip numbers matter.** A multiple-choice question with four options has a high guess rate, so correct answers tell the system less. Open questions are more informative.

**What a good AI tutor adds.** A language model can ask you to explain in your own words, respond to your wrong answer by working out what you probably misunderstood, and give a hint in steps: nudge, then bigger clue, then worked example.

?? In the example, why does one wrong answer lower the estimate of mastery so much?
- Because wrong answers are always final.
- *If you really knew the skill, a wrong answer would be unlikely (only a 10% slip), so the evidence favours "not yet learned".
- Because the system is broken.
- Because guessing is impossible.
>> Bayes' rule weighs how likely a wrong answer is under each possibility, and under "mastered" it is rare.

## 4
**Knowledge tracing in code.**

```python
def bkt_update(p_know, correct, slip=0.10, guess=0.20, learn=0.15):
    if correct:
        post = p_know * (1 - slip) / (p_know * (1 - slip) + (1 - p_know) * guess)
    else:
        post = p_know * slip / (p_know * slip + (1 - p_know) * (1 - guess))
    return post + (1 - post) * learn

p = 0.30
for answer in [True, False, True, True]:
    p = bkt_update(p, answer)
    print(round(p, 2))
```

Deep knowledge tracing (Piech and colleagues, 2015) replaced this with a recurrent network over a student's history, which predicts the next answer without hand-designed skill maps, at the cost of being harder to explain to teachers.

**Designing an AI tutor on a language model.**

- **System prompt**: tell it to ask before telling, give hints in stages, check understanding, and not hand over final answers unless the learner has tried ([[system-prompt]]).
- **Grounding**: give it the course material, the question, and the correct worked solution (hidden from the learner), so it does not invent its own and drift off the syllabus ([[rag]]).
- **Verification**: for maths, have a calculator or code run the numbers instead of trusting the model ([[tool-use]]).
- **Memory**: a record of what you have practised and got wrong, so it can revisit it later ([[spacing-testing]]).
- **Evaluation**: test with realistic student mistakes, and measure learning on a later test without the tool, not satisfaction or how long students stayed ([[evals]]).
- **Safety and privacy**: pupils' data is sensitive and often covered by special rules ([[privacy]], [[personal-data]]). Tools need guardrails for age-appropriate content ([[guardrails]]).

| Design choice | Helps learning when | Risk |
|---|---|---|
| Hints before answers | The learner tries first | Learners find ways to ask for the answer |
| Instant feedback | It is accurate and specific | Wrong feedback is believed |
| Personalised difficulty | It keeps the task challenging but doable | Too easy feels good but teaches little |
| Writing feedback | It shows what to improve | The tool rewrites the work, so the student does not |

**The cheating question.** Detecting AI-written text is unreliable. Many schools are moving towards assessment that does not depend on it: spoken explanations, work done in class and drafts shown over time.

?? What is the best way to test whether an AI tutor really improves learning?
- Ask students if they liked it.
- *Compare later performance on a test taken without the tool, against a similar group who did not use it.
- Count how many questions they asked.
- Check whether the tutor is polite.
>> Liking and activity are not learning; only later unaided performance shows whether it was gained.

## 5
**The old benchmark.** Bloom (1984) reported that students taught one to one, with mastery learning, did about two standard deviations better than students in a typical classroom: the "2 sigma problem", the hope that technology could deliver tutoring for everyone. Later reviews, such as VanLehn (2011), found a smaller gap: human tutoring was about as good as well-designed intelligent tutoring systems, both with large but not two-sigma effects. A large RAND study of the Cognitive Tutor Algebra program (Pane and colleagues, 2014) found no clear gain in the first year and a positive effect in the second, which shows how much depends on implementation and time.

**Evidence on language-model tutors is early, mixed and still arriving.** Bastani and colleagues (2025) found that unrestricted access to GPT-4 improved practice performance and harmed later exam performance, while a version built to give hints reduced the harm. Kestin and colleagues (2025) ran a trial in a Harvard physics course where a carefully designed tutor, built on the course's own teaching approach, led students to learn more in less time than an in-class active-learning lesson. That is a promising result for a well-designed tool in one course, not a guarantee for every tool or subject.

**Open issues.**

- **Learning versus performance.** Easy help raises performance now and can reduce learning later. Research on "desirable difficulties" suggests making learning a bit harder improves memory.
- **Equity.** An AI tutor may help most the pupils who already know how to use it, widening gaps, or it may give struggling pupils help they could never afford. Both are plausible and need measurement.
- **Motivation and relationship.** Much of teaching is encouragement and expectation. Whether software can carry that is unclear, and whether it should is a different question.
- **Accuracy and bias.** Models can explain wrongly and may give different quality of help to different languages and dialects ([[multilingual]]).
- **Long-term effects.** We have almost no evidence on what happens to skills after years of leaning on assistants.

Open: which designs produce lasting learning, for whom, at what age, and how to measure it fairly.

?? What did Bastani and colleagues find when pupils had plain GPT-4 help during practice and then lost it for an exam?
- The pupils did better than everyone else.
- *Practice scores were much higher with the assistant, but exam scores fell below those of pupils who never had it.
- Nothing changed.
- Only the hint-giving version caused harm.
>> Help that does the thinking for you improves performance now but can leave you worse off when it is removed.

@@ data-science
say: Most data science is asking a good question, getting and cleaning the data, summarising and charting it, and explaining the result honestly, with machine learning as one tool among several.
mixup: A data scientist does not spend the day building neural networks. Most of the time goes on understanding the question, wrangling data with queries, checking it, and explaining findings. A well-chosen average or chart often solves the problem; a model is used only when it earns its place.
real: In 1973 the statistician Francis Anscombe published four small datasets that have identical averages, spreads, correlation (about 0.82) and best-fit line, yet look completely different when plotted: one a clean line, one a curve, one a line with a single outlier, one a vertical stack with a single far-away point. "Anscombe's quartet" is still used to teach why you must look at data before trusting a summary.

## 1
Imagine you run a bakery and you want to know: why did sales drop last month?

You could guess. Or you could look. You open the till records and find the numbers. You tidy them, because some days are missing and one cake is listed twice. You group sales by day, and notice that the drop happened on weekdays only. You draw a picture. Then you notice that a school nearby was closed for half-term. That is your answer, and you explain it to the owner in two sentences and one chart.

That is most of what a **data scientist** or **data analyst** does all day. The job is detective work with numbers: ask a clear question, find the right records, clean them, look at them from several sides, and report what you found, along with how sure you are.

Sometimes, near the end, they build a prediction model, such as a forecast of next month's sales. But the thinking and checking come first. This everyday work of turning data into decisions is called **data science and analytics**.

?? What does a data analyst spend most of their time on?
- Building robots.
- *Understanding the question, getting and cleaning data, looking at it and explaining what it shows.
- Typing in new data all day.
- Training the biggest model they can.
>> The job is mostly question, data, checking and explanation, with models used only when needed.

## 2
**Data science and analytics** (data analysis, data analytics, business intelligence) is the work of turning an organisation's data into decisions. A typical project has these steps.

1. **Ask the question.** "Why did sales fall?" or "Which customers are likely to leave?" The quality of the question decides the value of everything else, and a good analyst asks what decision the answer will feed ([[business-metrics]]).
2. **Get the data.** Most company data sits in databases and a central **warehouse** of cleaned tables ([[warehouse]], [[databases]]). Analysts pull it with queries in SQL ([[sql]]).
3. **Look at it and clean it.** Missing values, duplicates, odd units, outliers ([[eda]], [[cleaning]], [[missing-values]]). Many analysts find that this takes more of their week than anything else.
4. **Summarise and chart.** Averages, medians, group totals, trends, comparisons ([[average]]).
5. **Test and model.** Check whether a difference is likely real or chance ([[hypothesis-tests]]), run experiments ([[ab-test]]), and sometimes fit a model to predict ([[regression]], [[supervised]]).
6. **Communicate.** A dashboard that people can return to, a short report, or a talk. The best ones lead with the answer, show the chart and say what is uncertain.

**Roles.** Titles vary. Analysts tend to focus on queries, dashboards and reports. Data scientists do the same plus more statistics and modelling. Data engineers build the pipelines that deliver the data ([[etl]]). Machine-learning engineers put models into products.

**What it is not.** It is not the same as AI research, and it is not just machine learning. Machine learning is a tool the data scientist picks up when a prediction is needed.

**How to think about it.** Analysis only matters if it changes a decision or moves a number that the business tracks. Always start from "so what?" and always begin with looking, not modelling ([[eda]]).

?? What is the first thing a good analyst does with a new dataset?
- Train a model.
- *Look at it: how big it is, what is missing, what the values look like.
- Send the results to the boss.
- Delete the outliers.
>> Trust follows inspection; many wrong conclusions begin with data nobody examined.

## 3
**A worked analysis: did the new checkout page help?** An online shop shows the old page (A) to 2,000 visitors and the new page (B) to 2,000 others.

| Page | Visitors | Purchases | Rate |
|---|---|---|---|
| A (old) | 2,000 | 120 | 6.0% |
| B (new) | 2,000 | 150 | 7.5% |

B looks better, by 1.5 percentage points. But could chance explain it? Test ([[hypothesis-tests]], [[ab-test]]):

1. Pooled rate: $(120 + 150)/4000 = 0.0675$.
2. Standard error of the difference: $\sqrt{0.0675 \times 0.9325 \times (1/2000 + 1/2000)} \approx 0.0079$.
3. $z = 0.015 / 0.0079 \approx 1.89$.
4. The two-sided p-value is about 0.06.

At the usual 5% bar, this is not quite convincing. The honest report says: "B looked better, by 1.5 points, but the data is not enough to be sure; here is how many more visitors we need." Don't round it up to "B wins".

**The query behind it.**

```sql
SELECT page, COUNT(*) AS visitors,
       SUM(purchased) AS purchases,
       ROUND(100.0 * SUM(purchased) / COUNT(*), 1) AS rate_pct
FROM checkout_visits
WHERE visit_date BETWEEN '2025-03-01' AND '2025-03-14'
GROUP BY page;
```

**A trap: Simpson's paradox.** In one 1973 analysis of admissions at the University of California, Berkeley (Bickel and colleagues, 1975), women appeared to be admitted at a lower overall rate, but within most individual departments the rates for women were similar or higher. Women had applied more to departments that were harder to get into. Combining groups can reverse a trend, so always check by subgroup ([[confounders]]).

?? In the checkout example, why should the analyst not simply report "B wins"?
- Because B is always worse.
- *A 1.5-point difference with p about 0.06 could still be chance; the honest claim is that it is promising but not yet convincing.
- Because the sample sizes were equal.
- Because purchases cannot be counted.
>> The test shows the gap is not far enough beyond chance variation to be sure.

## 4
**The everyday toolkit.**

| Need | Common tools |
|---|---|
| Pull data | SQL, a warehouse such as BigQuery, Snowflake or Redshift ([[warehouse]]) |
| Wrangle and explore | Python with pandas or Polars; R; notebooks ([[notebook]], [[python]]) |
| Chart | matplotlib, Plotly, ggplot2 |
| Dashboards | Tableau, Power BI, Looker, Metabase, Superset |
| Transform data reliably | dbt, scheduled pipelines ([[etl]]) |
| Models | scikit-learn, statsmodels, gradient-boosted trees |

```python
import pandas as pd
df = pd.read_sql("SELECT * FROM orders WHERE order_date >= '2025-01-01'", conn)
print(df.shape, df.isna().mean().round(3).to_dict())      # size and share missing, per column
print(df.duplicated(["order_id"]).sum())                  # duplicate keys?
daily = df.groupby("order_date")["amount"].agg(["count", "sum", "median"])
daily["sum"].rolling(7).mean().plot()                     # smooth the weekday pattern
```

**Habits of careful analysts.**

- **Define the metric first.** "Active user", "revenue" and "churn" each have several versions. Write the definition and use one shared source ([[business-metrics]], [[data-contracts]]).
- **Check joins.** A join that quietly duplicates rows doubles revenue. Count rows before and after.
- **Beware many comparisons.** Test twenty things and one will look significant by luck ([[multiple-testing]]). Decide what to test before you look.
- **Correlation is not cause.** An observed link may come from a third factor ([[correlation-cause]], [[confounders]]). An experiment is the cleanest fix.
- **Make it reproducible.** Keep the query and code, pin data versions, and let someone else rerun it ([[reproducible]]).
- **Use the simplest thing that works.** A median by group and a chart often beat a model, and are easier to defend.

**Where language models fit.** They write first-draft SQL and chart code, explain unfamiliar tables and summarise results. They also write wrong queries that run fine, such as a join on the wrong key. Always read the generated query, test it on a case with a known answer, and check the row counts ([[language-model]], [[hallucination]]).

?? Why is it risky to trust a SQL query written by a language model without checking it?
- SQL cannot be generated by models.
- *It can run without errors and still answer the wrong question, such as joining on the wrong key and double-counting.
- It will always crash.
- Queries written by models are too slow.
>> A query that runs is not a query that is right; checking against known totals catches silent mistakes.

## 5
**The term and the craft.** "Data scientist" was popularised in the early 2010s; Davenport and Patil (2012) called it the sexiest job of the century in the Harvard Business Review. The craft is older. Tukey (1962) argued for a data analysis that is exploratory and practical rather than only theoretical, and his 1977 book on exploratory data analysis gave analysts many of the plots they still use ([[eda]]).

**The garden of forking paths.** Simmons, Nelson and Simonsohn (2011) showed that small, unreported choices in an analysis, such as which outliers to drop or when to stop collecting data, can make false findings look significant. Gelman and Loken (2013) described the same problem in broader terms: even without deliberate fishing, the many analysis choices made after seeing the data inflate false positives. Defences are pre-registration, holding out data, and reporting every analysis run ([[replication-crisis]], [[multiple-testing]]).

**Language models change the work.** Benchmarks for turning a question into a database query, such as Spider (Yu and colleagues, 2018) and the larger BIRD (Li and colleagues, 2023), found that models did well on simple, clean schemas and badly on messy, realistic ones, where knowing the business meaning of a column counts most. Newer enterprise-style benchmarks remain hard. So the human work is moving towards asking good questions, defining metrics, validating queries and deciding what the answer means for the business, while typing the code becomes less of the day ([[workflows]], [[ai-coding]]).

**Open problems.**

- Keeping an assistant's answers consistent with a company's own definitions of its metrics.
- Auditing automated analysis, so that errors from generated queries do not reach a board paper.
- Teaching statistical judgement when producing a chart takes seconds.
- Causal questions: most business questions are "what would happen if we changed this?", which dashboards alone cannot answer ([[causality]], [[experiments-design]]).

?? What did Anscombe's quartet show?
- That averages are always misleading.
- *Very different datasets can share the same summary statistics, so you must plot the data.
- That correlation is causation.
- That outliers can be ignored.
>> Identical averages, spreads, correlation and fitted line hid four quite different shapes.

@@ digital-twins
say: A digital twin is a simulated copy of a real machine, building or process that is kept in step with live sensor data, so people can test changes and spot problems on the copy before touching the real thing.
mixup: A digital twin is not just a 3D model or a pretty dashboard. A model that is drawn once and never updated is a plain simulation. What makes it a twin is the live link: sensor data keeps the copy matching the real thing, and what is learned on the copy is used on the real one.
real: The idea of a digital twin is usually traced to Michael Grieves, who described a virtual copy of a product, linked to the real one, in work around 2002 and 2003 on managing a product's life. The name "digital twin" came later. NASA technology roadmap work around 2010 is often cited as an early use of it, for mirroring spacecraft and vehicles, though exactly where the phrase began is disputed. The approach has since spread to jet engines, wind turbines, factories, buildings and cities.

## 1
Imagine a model railway layout in your bedroom that exactly copies a real station. Every time a real train arrives on the real platform, the toy train moves to the same place on your layout. When a real signal turns red, so does the toy one.

Because your copy always matches the real one, you can ask clever questions. "What if I add an extra train at eight o'clock?" You try it on the model. The model train jam shows you a problem, and nobody was delayed. Then you change the real timetable with confidence.

Could you test a change to a whole factory on a computer before touching the real one? That is exactly the idea. A **digital twin** is a computer copy of a real machine, building or process that is kept up to date with live readings from sensors. You experiment on the copy, where mistakes are free, and act on the real thing only when you have learned what works.

?? What makes a digital twin different from an ordinary computer model of a machine?
- It is always in 3D.
- *It is kept in step with the real machine by live sensor data.
- It is built by a robot.
- It is cheaper.
>> The live link to real readings is what turns a one-off model into a twin.

## 2
A **digital twin** has three parts.

- **A model of the thing.** This may be a physics simulation (equations for heat, flow, stress), a learned model built from past data, or a mix. It predicts how the real thing should behave.
- **A live data link.** Sensors on the real machine send readings, such as temperature, pressure, speed or vibration, to the twin all the time ([[time-series]]).
- **A use.** People ask the twin questions: what will happen to the real thing in the next hour ([[state-space]])? Is it behaving as predicted? What if I change a setting?

**Why it is useful.**

- **Spotting trouble.** If the real readings drift away from what the twin predicts, something unusual is going on, perhaps a part wearing out ([[anomaly]]).
- **Safe testing.** Try a new schedule, a bigger load or a new control setting on the copy first. A twin is a simulated environment tied to one real machine or place ([[environments]]).
- **Planning.** Estimate when a part will need replacing, or how a building will use energy on a hot week.
- **Training and testing robots and software.** An agent or robot can practise in a faithful copy of the real site before it is allowed near the real one ([[sim-tests]]).

**What it is not.** It is not magic: a twin is only as good as its model and its sensors. It also is not one product; the word covers anything from one pump to a whole city.

**How to think about it.** A twin is a loop: measure the real thing, compare it with the prediction, update the copy, then use the copy to decide what to do. The old and simpler idea behind it is the simulation; the new part is keeping it continuously synchronised with reality. When the real and the model disagree, that disagreement is itself information.

?? A twin of a pump predicts 60 degrees but the sensor reads 75. What is the most useful reading of this?
- The twin is always wrong.
- *Something about the real pump may have changed, or a sensor has failed, and it deserves a check.
- Nothing, because simulations are never exact.
- The pump has been replaced.
>> A large gap between prediction and reading is the signal a twin is built to surface.

## 3
**A tiny twin, step by step.** Take a water tank heated by a heater. A simple model of the temperature $T$ each minute is

$$T_{k+1} = T_k + a\,(T_{\text{room}} - T_k) + b\,P_k$$

where $a = 0.1$ is how fast the tank loses heat to the room, $b = 0.5$ is the warming per unit of heater power $P$, and the room is at 20 degrees.

**Minute 1.** The tank is at 60 and the heater runs at power 10.

$$T = 60 + 0.1\,(20 - 60) + 0.5 \times 10 = 60 - 4 + 5 = 61$$

The twin predicts 61. The sensor reads 61.2. The residual (reading minus prediction) is 0.2, small. Keep the twin honest by nudging it towards the reading, with weight 0.5: $61 + 0.5 \times 0.2 = 61.1$ ([[kalman]]).

**Minute 2.** From 61.1: $61.1 + 0.1\,(20 - 61.1) + 5 = 61.1 - 4.11 + 5 = 61.99$. The sensor reads 64.5. The residual is $64.5 - 61.99 = 2.51$. If the twin's alarm limit is 1.5, this raises an alert. The real tank is warmer than the physics say it should be. Perhaps the heater is stuck on, or the thermostat is off, or the tank lost its lid. A person looks.

**Using it for what-if.** Run the twin for 30 minutes at power 8 instead of 10 and see where the temperature ends up, with no risk to the real tank.

**Choosing the limit.** If normal residuals vary by about 0.5, a limit of three times that, 1.5, rarely trips by chance. A tighter limit catches problems sooner but raises more false alarms ([[thresholds-signal-detection]]).

?? In the example, why is the residual of 2.51 worrying while 0.2 is not?
- Because 2.51 is a bigger number than the sensor.
- *The first is well outside normal sensor and model error, so the real tank is behaving unlike the model; 0.2 is within it.
- Because heaters never fail.
- Because the room temperature changed.
>> Alarms depend on how large the gap is compared with the usual noise.

## 4
**Architecture.** A typical industrial twin has: sensors and a gateway sending readings (often by MQTT or OPC UA); a time-series store; a model that runs alongside; a synchronisation step that updates the model's state; and applications (alerts, dashboards, what-if tools).

```python
class TankTwin:
    def __init__(self, T0, a=0.1, b=0.5, room=20.0, gain=0.5, limit=1.5):
        self.T, self.a, self.b, self.room, self.gain, self.limit = T0, a, b, room, gain, limit

    def step(self, power, measured):
        pred = self.T + self.a * (self.room - self.T) + self.b * power   # physics
        resid = measured - pred
        self.T = pred + self.gain * resid                                # sync with reality
        return pred, resid, abs(resid) > self.limit                      # (prediction, residual, alert?)

    def what_if(self, power_plan, T=None):
        T = self.T if T is None else T
        for p in power_plan:
            T = T + self.a * (self.room - T) + self.b * p
        return T                      # run the copy forward without touching the real tank
```

For real systems, the update step is usually a Kalman filter or related state estimator ([[kalman]]), and the model may be a set of equations solved numerically ([[differential-equations]], [[numerical-methods]]).

**Kinds of model.**

| Kind | Strength | Weakness |
|---|---|---|
| Physics-based simulation | Works outside past experience; explainable | Slow to run; needs exact knowledge of the system |
| Learned (data-driven) model | Fast; fits messy reality | Fails beyond the data it saw ([[generalisation]]) |
| Hybrid | Physics for structure, data for what is unknown | More work to build and check |

**What goes wrong.**

- **Calibration drift.** Sensors age; the model slowly stops matching the real asset ([[drift]]).
- **Missing data.** Dropped readings and clock mismatches break the link.
- **Too much detail.** A model that tries to capture everything is slow and hard to validate. Decide what question it must answer, and model just enough.
- **Security.** A twin connected to real equipment is a new way in for attackers ([[web-security]]).
- **No owner.** Twins fail when nobody is responsible for keeping the model current.

**Using it with AI.** Anomaly detection on the residuals ([[anomaly]]); reinforcement learning or planning tools trained in the twin and tried there before the real site ([[deep-rl]]); language models as a way for staff to ask questions of the twin's data.

?? Why do real twins usually use a filter such as a Kalman filter to update their state?
- To make the picture look smoother.
- *To blend the model's prediction with noisy sensor readings, so the twin stays close to reality without chasing every glitch.
- To delete old data.
- To avoid needing a model.
>> The filter weighs how much to trust the physics against how much to trust the sensors.

## 5
**Why twins are hard.** The National Academies of Sciences, Engineering, and Medicine (2024) reviewed the field and said that the concept is used loosely, and that the research gaps include verifying that the model is correct, validating it against reality, and quantifying uncertainty in the twin's predictions, especially as it changes over time. A twin that gives a single confident number without a margin can mislead.

**Faster models.** Full physics simulations can take hours, too slow for a live twin. Learned stand-ins, called surrogate models, aim to give nearly the same answer in a fraction of a second. Physics-informed neural networks (Raissi, Perdikaris and Karniadakis, 2019) train a network to fit data while obeying the governing equations. Neural operators, such as the Fourier neural operator (Li and colleagues, 2020), learn the mapping from conditions to solutions of equations and, in tests on fluid-flow problems, ran far faster than conventional solvers ([[pde-fields]], [[fourier]]).

**Bigger twins.** The European Union's Destination Earth programme, begun in 2022, is building digital twins of parts of the Earth system for weather extremes and climate, and machine-learned weather models are now fast enough to help run many scenarios ([[weather-ai]], [[weather-climate-models]]). Cities, such as Singapore with its Virtual Singapore project, have built 3D twins to test planning decisions.

**Robots and agents.** As AI agents and robots take on physical work, twins serve as the test bed, but a gap between simulation and reality still causes failures when the learned behaviour meets the real world ([[robotics]], [[sim-tests]]).

**Open problems.**

- How to prove a twin is good enough for a safety-critical decision.
- How to update models automatically, without the twin drifting from the thing it copies.
- How to combine the physics we know with data for what we do not.
- How to link twins of different parts, a motor, a line, a plant, a supply chain, into one reliable whole.
- Where twins add real value, and where "digital twin" is a label stuck on an ordinary dashboard.

?? What problem do surrogate models, such as neural operators, aim to solve for digital twins?
- Making sensors cheaper.
- *Full physics simulations are too slow for live use, so a learned stand-in gives nearly the same answer much faster.
- Removing the need for any data.
- Making twins look three-dimensional.
>> A twin must keep up with the real machine, and learned approximations can run in milliseconds where the full model takes hours.

@@ rpa
say: Robotic process automation uses software robots that copy a person's clicks and keystrokes through existing screens, so office work can be automated on old systems that offer no proper way for programs to connect.
mixup: Despite the name, there is no physical robot. And an RPA bot is not intelligent: it follows a fixed script and breaks when a button moves. It is often paired with models that read documents, but the clicking part is just a recording of steps.
real: Mary Lacity (University of Missouri-St. Louis), Leslie Willcocks (London School of Economics) and Andrew Craig published a case study in April 2015 of software robots at the UK telecoms company Telefónica O2. Using Blue Prism software, the company had automated 15 core back-office processes by early 2015, such as SIM swaps and credit checks, and a small in-house team of its own staff, trained by the vendor, built the robots. The case became a widely read early example of robotic process automation in business.

## 1
Imagine a clerk whose job is to copy numbers from one screen into another. Each morning she opens an email, finds the invoice number, opens the accounts program, clicks "New", types the number, picks the supplier from a list, types the amount, and clicks "Save". Then she does it again for the next invoice, hundreds of times.

Now imagine that you film her doing it once, and a program learns the exact clicks and keystrokes. From then on, the program sits at its own desk and repeats those steps, at any hour, without getting bored or mistyping.

That is **robotic process automation**, or RPA. The "robot" is software that works the screen the way a person would: moving the pointer, clicking, typing and copying. It is useful because many old systems at banks, insurers and government offices have no proper way for another program to talk to them. The only way in is the screen that a person uses.

?? Why do companies use software robots that click through screens?
- Because physical robots are cheaper.
- *Because some old systems have no other way to connect, so the screen is the only door.
- Because screens are faster than databases.
- Because they want to hide data.
>> Where there is no API, copying what a person does on the screen is a way to automate.

## 2
**RPA** (robotic process automation, software robots, RPA bots) means scripts that operate other programs through their user interface, the way a person would. Well-known products include UiPath, Automation Anywhere and Blue Prism.

**What it does well.**

- Repetitive tasks with clear steps and the same screens every time: copying data between systems, filling forms, downloading reports, checking a status.
- Work that moves between many systems that do not talk to each other, where building a proper connection ([[apis]]) would cost too much or is impossible.
- Fast wins: a bot can be built in days and sits on top of the old system, without changing it.

**What it does badly.** It is brittle. If a button moves, a pop-up appears, a page loads slowly or the layout changes after an update, the bot clicks the wrong place or stops. It cannot cope with surprises, and it has no judgement.

**Rules and models.** A bot follows fixed if-then rules written by people ([[rule-engines]]): "if the amount is under 1,000, approve; otherwise send to a person." Since about the late 2010s, vendors add machine learning to the front: a model reads a scanned invoice or an email and pulls out the fields ([[doc-parsing]]), or decides which of several queues a case belongs in. This mix is sometimes called intelligent automation. The model reads and decides; the bot acts.

**What it is not.** It is not an AI agent. A software robot replays a fixed script, whereas an agent that looks at the screen and decides each step can handle layouts it has not seen ([[computer-use]]). RPA is also not a physical robot, and not a replacement for a proper connection when one exists.

**How to think about it.** RPA is the glue of last resort. If you can use an API, do; it is more stable and faster. RPA is for the gaps where nobody can, or will, change the underlying system. A good rule is to automate a process only once it is stable and well understood, because automating a mess just makes mistakes faster.

?? What is the main weakness of a classic RPA bot?
- It is too intelligent.
- *It follows a fixed script, so small changes to the screen can break it.
- It is too slow to type.
- It cannot be run overnight.
>> The bot replays recorded steps and has no judgement, so a moved button or unexpected pop-up can stop it.

## 3
**What happens in one run.** A bot processes supplier invoices that arrive by email.

1. **Trigger**: a new email with a PDF attachment arrives in the invoices inbox.
2. **Read**: a document model extracts the invoice number, supplier, date and total ([[doc-parsing]]). It reports how confident it is in each field.
3. **Check rules**: is the supplier in the approved list? Does the invoice number already exist? Is the total under the limit?
4. **Act**: open the finance system, click New Invoice, type the fields, click Save.
5. **Exceptions**: if any rule fails or confidence is low, put the invoice in a queue for a person with a note saying why.
6. **Log**: record what was done, for audit.

**A cost example.** A team handles 300 invoices a day. By hand, each takes 4 minutes: $300 \times 4 = 1{,}200$ minutes, 20 hours a day. Suppose the bot handles 85% on its own, and the other 15% (45 invoices) are exceptions that a person handles in 6 minutes each, including the extra checking.

- Person time left: $45 \times 6 = 270$ minutes, 4.5 hours.
- Saved: $20 - 4.5 = 15.5$ hours a day.

But count what the bot costs: licences, someone to build it, and upkeep. If the finance screens change twice a year and each fix takes two days of an engineer, that is a regular cost. The saving is real, but not the full 15.5 hours of free money.

**Why the 85% matters.** The exceptions are the hard cases. Pushing from 85% to 95% automation usually costs far more effort than reaching 85% did.

**A quick test of fit.** Is the process rule-based? Is it high volume? Are the inputs digital and consistent? Is it stable? If yes to all four, RPA is a good candidate.

?? In the example, why is the real saving smaller than 15.5 hours a day?
- Because the bot types slowly.
- *The bot has costs: licences, building it, and fixing it when the screens change.
- Because exceptions are free.
- Because people work faster than bots.
>> The time saved is partly offset by the cost of building, running and repairing the automation.

## 4
**How a bot finds things on a screen.** Old tools identify an element by its selector (the name or identifier of a field in the page or the application), by an image match, or as a last resort by screen coordinates. Selectors are the most stable. Coordinates are the most fragile.

A modern open-source equivalent for web-based tasks:

```python
from playwright.sync_api import sync_playwright

def enter_invoice(inv):
    with sync_playwright() as p:
        page = p.chromium.launch(headless=True).new_page()
        page.goto("https://finance.example.internal/invoices/new")
        page.fill("#supplier", inv["supplier"])
        page.fill("#invoice-number", inv["number"])
        page.fill("#amount", f'{inv["total"]:.2f}')
        page.click("button:has-text('Save')")
        page.wait_for_selector("text=Invoice saved", timeout=10_000)   # confirm, do not assume
```

**Design points.**

- **Confirm every step.** Wait for the expected result and check it; do not assume a click worked.
- **Route exceptions to people**, using a confidence threshold on the model's reading ([[human-in-loop]]).
- **Secrets**: bots use credentials, so store them in a vault, give each bot its own account, and limit what it can do ([[secrets]], [[access-control]]).
- **Audit trail**: log what each bot did, and when ([[audit-logs]]).
- **Monitoring**: alert when a bot fails or a queue grows ([[monitoring]]).
- **Change management**: when the target system updates, bots must be tested again.

| Approach | When to choose it |
|---|---|
| API or database integration | A proper interface exists. Stable, fast, preferred |
| Classic RPA script | No interface; the process and screens are stable |
| RPA plus a document model | Inputs are messy (scans, emails) but the steps are fixed |
| Screen-reading agent | Screens vary, or tasks need judgement, and mistakes can be caught |

**Common failure causes.** Layout changes, timing (a page loads more slowly than the script waits), expired passwords, pop-ups, changes in data format and processes that were never as regular as the team believed.

?? Why is a selector usually better than screen coordinates for finding a button?
- Selectors work without a screen.
- *A selector names the element, so it still works if the button moves; coordinates break when layout changes.
- Coordinates are secret.
- Selectors are always faster.
>> Identifying a thing by what it is survives layout changes better than identifying it by where it is.

## 5
**From scripts to agents.** The new approach is to let a model look at a screenshot and decide where to click. Anthropic released a computer-use capability in 2024, and other labs have released similar agents ([[computer-use]], [[agent]]). Benchmarks show the challenge. In OSWorld (Xie and colleagues, 2024), real computer tasks across operating systems, people succeeded on about 72% of tasks, whereas the best model at the time managed about 12%. WebArena (Zhou and colleagues, 2023) found a similar gap on web tasks, with people near 78% and an agent built on GPT-4 at about 14%. Results have risen a great deal since, but reliability on long, multi-step tasks is still well below that of a person, and the gap matters when a mistake means a wrong payment.

**Why not just replace scripts?** Agents cost more per task, are slower, and can behave differently each run, which auditors dislike. A fixed script is predictable. Many teams therefore use a hybrid: scripts for stable steps, a model for the messy parts such as reading a document or recovering from an unexpected pop-up.

**Security.** An agent that reads screens can be tricked by text on the page. A hidden instruction on a web page or in an email could redirect it ([[prompt-injection]]). Bots with wide access are valuable targets, so permissions must be narrow ([[tool-permissions]], [[lethal-trifecta]]).

**Process mining and discovery.** Tools that watch how people actually work and propose what to automate are growing, since many processes turn out to be more varied than their written procedure.

**Jobs and organisation.** Research on early RPA, including Lacity and Willcocks' case studies, reported gains in cost and service quality, while the effect on jobs varies by company and is still debated ([[automation-jobs]]).

Open problems: making screen-reading agents reliable and cheap enough to replace scripts, proving to auditors what an agent did and why, protecting against injected instructions, and deciding which processes should be redesigned and connected properly instead of automated on top of old screens.

?? What gap did OSWorld and WebArena show when they were released?
- Models were already better than people.
- *People completed far more of the computer tasks than the best AI agents of the time.
- Both groups scored the same.
- Agents could not use a mouse at all.
>> Early agents scored in the low teens against about 72 to 78% for people, which is why reliability is still the central issue.

@@ aiops
say: AIOps applies anomaly detection, grouping and language models to the logs, metrics and alerts of IT systems, so teams can find what is breaking, see which alerts belong together, and get a head start on the explanation.
mixup: AIOps does not mean an AI that runs your servers on its own. In practice it is mostly noise reduction and pattern-spotting that helps a human on call. And it is not MLOps: MLOps is about running machine-learning systems well, while AIOps is using machine learning to run IT systems.
real: Researchers at Microsoft (Ahmed and colleagues, 2023) studied whether large language models could help engineers who are woken by a cloud incident. Using a large collection of real incidents from Microsoft's cloud services, they trained and tested models to suggest the likely root cause and a first mitigation step from the incident's title and summary. The suggestions were useful enough to be a starting point for on-call engineers, though not reliable enough to act on without a person checking.

## 1
Imagine you are the caretaker of a huge building with ten thousand rooms. Every room has a smoke alarm, a thermostat and a water sensor. On a bad night, hundreds of alarms go off at once. A burst pipe on the third floor trips the water sensors, which switch off a pump, which trips the heating alarms on four other floors. You get a thousand beeps and no idea which one matters.

A good assistant would do three things. It would say "these 300 alarms all began within a minute and are all connected to the same pipe". It would say "this one temperature reading is odd compared with every other Tuesday night". And it would tell you "last time this happened, the cause was the third-floor valve".

That is **AIOps**: using AI to help the engineers who look after computer systems. Big websites and company systems produce millions of log lines, graphs and alerts. Can AI spot what is breaking before the engineers do? Sometimes, yes. It cannot fix everything, but it can cut through the noise.

?? What is the most realistic job for AIOps tools during an outage?
- Replacing the engineers.
- *Grouping related alerts, flagging unusual behaviour and suggesting where to look.
- Stopping all outages from ever happening.
- Writing the company's website.
>> The tools reduce noise and point to likely causes, with people deciding what to do.

## 2
**AIOps** (AI for IT operations) uses machine learning on the data that running software produces: **metrics** (numbers over time, such as response time), **logs** (text messages from programs), **traces** (the path of one request through many services) and **tickets** (what people reported). The term was popularised by the analyst firm Gartner in the mid-2010s.

**What it does.**

- **Anomaly detection.** Flag a metric that has started to behave unusually, such as response time creeping up, without a person setting a fixed threshold for each one ([[anomaly]]).
- **Alert grouping.** When one fault triggers hundreds of alerts, join them into one incident, using time, the service involved and how services depend on each other ([[alerting]]).
- **Root-cause hints.** Suggest which change, service or component probably started it, for example "errors began two minutes after a new release".
- **Summaries and search.** Language models summarise an incident, find similar past ones and draft the first update for the team ([[language-model]], [[incident-response]]).
- **Forecasting.** Predict when a disk will fill or traffic will peak ([[time-series]]).

**Why it matters.** Modern systems have thousands of parts, and people on call are woken by false alarms. Too many alerts means real ones are missed. Cutting noise and speeding up diagnosis shortens outages ([[on-call]], [[slos]]).

**What it is not.** It is not MLOps, which is about running machine-learning systems well ([[mlops-maturity]]). And it does not replace good basics: without clear metrics, sensible alerts and tidy logs, AIOps has nothing good to learn from ([[monitoring]]).

**How to think about it.** AIOps sits on top of monitoring. Monitoring collects the signals ([[monitoring]], [[tracing]]). AIOps helps decide which signals matter, and then answers "what changed?" The more of the system you describe in the data, such as which service calls which, the better it can reason. It works best as an assistant that ranks and explains, with a human making the call.

?? Why is grouping alerts useful?
- It makes alerts quieter by deleting them.
- *One fault often triggers hundreds of alerts, and grouping shows engineers it is a single problem.
- It stops faults.
- It removes the need for logs.
>> Grouping turns an alert storm into one incident, so people can work on the cause.

## 3
**Spotting an unusual number.** The response time of a web service is normally about 200 ms with a spread (standard deviation) of 10 ms. A reading far from normal can be measured in spreads (the normal curve, see [[gaussian]]).

| Reading | Distance from normal | Distance in spreads |
|---|---|---|
| 215 ms | 15 | 1.5 |
| 230 ms | 30 | 3.0 |
| 260 ms | 60 | 6.0 |

A reading 1.5 spreads away happens often by chance, so ignore it. Three spreads away is rare, about 1 in 370 for a normal curve. Six spreads away is far outside. A simple rule is: alert when a reading is more than 3 spreads from its recent normal for several minutes in a row.

**Why this is harder than it looks.** Real traffic has daily and weekly cycles: 200 ms at 3 am may be normal at 9 am but strange at 3 am. So the "normal" must be calculated for the same time of day and week. And after a release, a new normal may appear.

**Grouping alerts, by hand.** Six alerts arrive in two minutes.

- Database slow (db-1), 10:01
- API latency high (api), 10:01
- Checkout errors (checkout), 10:02
- API latency high (api, other region), 10:02
- Disk 95% (log-server), 10:02
- Search errors (search), 10:03

The service map says api, checkout and search all depend on db-1. Together with timing, five of the six fit one group with db-1 as the likely origin; the disk alert is unrelated and stays separate. Two incidents instead of six pages.

**The cost of mistakes.** A missed real fault is costly. A false alarm wakes someone at night. AIOps always trades one against the other, and the setting has to be tuned to the team ([[thresholds-signal-detection]]).

?? In the example, why is a reading of 215 ms not worth an alert but 260 ms is?
- 260 is a bigger number than 215.
- *215 is only 1.5 spreads from normal, which happens often by chance; 260 is 6 spreads away, which almost never does.
- Because latency below 250 ms is always fine.
- Because the time of day is different.
>> Alerts rest on how unusual a reading is compared with its normal variation, not on its raw size.

## 4
**Techniques.**

| Task | Typical methods |
|---|---|
| Metric anomalies | Rolling statistics, seasonal models, isolation forests, forecasting residuals ([[anomaly]], [[time-series]]) |
| Log analysis | Turn messages into templates (Drain parser; He and colleagues, 2017), then count templates and look for new or rare ones; sequence models such as DeepLog (Du and colleagues, 2017) |
| Alert grouping | Time windows, shared labels, service dependency graphs ([[graph-data]]) |
| Root cause | Compare metrics before and after the start; traverse the dependency graph; link to recent deployments |
| Language models | Summaries, similar-incident search with embeddings, drafting updates, answering questions from runbooks ([[rag]], [[embedding]]) |

```python
import pandas as pd

def seasonal_zscore(s: pd.Series, weeks=4):
    """z-score of each point against the same time-of-week in previous weeks."""
    out = pd.Series(index=s.index, dtype=float)
    for t in s.index:
        past = [s.get(t - pd.Timedelta(weeks=k)) for k in range(1, weeks + 1)]
        past = pd.Series([x for x in past if pd.notna(x)])
        if len(past) >= 3 and past.std() > 0:
            out[t] = (s[t] - past.mean()) / past.std()
    return out

alerts = seasonal_zscore(latency_ms)
page = (alerts.abs() > 3).rolling(5).sum() == 5       # 5 minutes in a row, not one spike
```

**Practical lessons.**

- **Start from the pain.** Count which alerts wake people and which lead to no action. Remove or fix those first; a model is the last step.
- **Labelled incidents are few.** Most methods are unsupervised or use weak labels, and evaluation is hard ([[unsupervised]], [[evals]]).
- **Keep humans in control.** Show why something was flagged, and let engineers mark it right or wrong; that feedback becomes training data ([[human-in-loop]]).
- **Link to change.** Many incidents follow a release or setting change. Feeding in deployments and feature flags makes root-cause hints much better ([[feature-flags]], [[canary]]).
- **Watch the watcher.** AIOps models drift too, and need their own checks ([[drift]]).
- **Language models can mislead.** A fluent but wrong explanation sent an engineer the wrong way costs time ([[hallucination]]). Require links to the log lines or graphs behind each claim.

?? Why do AIOps systems often compare a metric with the same time in previous weeks?
- To make graphs look smooth.
- *Traffic has daily and weekly cycles, so what is normal depends on the time of day and week.
- To save storage.
- Because older data is more accurate.
>> A fixed threshold misfires when normal behaviour changes with the clock.

## 5
**Where the research stands.** Surveys of AIOps (for example Notaro and colleagues, 2021) found the work on managing failures fragmented, with no shared way to classify methods by the data they need. Log datasets such as those in the Loghub collection have helped, though they are mostly cleaner than real production logs.

**Language-model agents.** Ahmed and colleagues (2023) at Microsoft showed that models fine-tuned on past incidents could suggest causes and mitigations that engineers found a useful starting point. Benchmarks for harder tasks, such as OpenRCA (2025), ask a model to find the cause of a failure from large volumes of real telemetry, and found that even strong models solved only a minority of cases. Agents are now being tested on reading dashboards, running safe diagnostic commands and proposing fixes, with a human approving each action ([[agent]], [[tool-use]], [[research-agents]]).

**Open problems.**

- **Causation, not correlation.** Many metrics move together during an outage, so finding which one started it is hard ([[causality]]).
- **Rare events.** The incidents that matter most are those the system has never seen before.
- **Trust and calibration.** How often is the suggestion right, and does the tool say when it does not know ([[calibration]])?
- **Safe action.** Letting an agent restart a service or roll back a release is powerful and dangerous; permissions and approval steps are central ([[tool-permissions]], [[rollback]]).
- **Learning from every incident.** Writing good post-incident reviews, and using them to improve the tools ([[postmortems]]).
- **Evidence of benefit.** Vendors report shorter outages, but independent, well-controlled measurements are scarce.

?? What did benchmarks such as OpenRCA find about language models finding the root cause of failures?
- They solved nearly all cases.
- *Even strong models solved only a minority of cases from real telemetry.
- They could not read logs at all.
- They did better than every human engineer.
>> Diagnosing a failure from large volumes of raw data is still hard, which is why a human stays in the loop.

