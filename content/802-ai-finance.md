@@ financial-crime
say: Banks catch money laundering, sanctions breaches and identity fraud by combining fixed rules, models that flag the unusual and graph analysis of who pays whom, then passing a small number of alerts to human investigators.
mixup: Transaction monitoring does not prove anyone is a criminal. It produces alerts, most of which turn out to be innocent, and a trained investigator decides which few deserve a suspicious activity report to the authorities.
real: Between roughly 2007 and 2015, huge volumes of suspect money, reported at around 200 billion euros, passed through the Estonian branch of Denmark's Danske Bank, mostly for customers who lived outside Estonia. The bank's own checks had not stopped it. Danske later admitted failings in its controls, and the case became one of the best known money-laundering scandals in Europe. It pushed banks and regulators to ask for better monitoring of foreign customers and of payments that move through chains of accounts.

## 1
Imagine a corner shop that normally takes about forty small cash payments a day. One morning a stranger comes in six times, each time buying a single cheap sweet and paying with a different gift card. Another day, a customer pays in so many tiny amounts that the till runs out of room. You would not call the police yet, but you would notice. Something is off, and you would keep an eye on it.

A bank is that shop, with millions of customers and billions of payments. Criminals who have stolen or earned dirty money want to make it look clean. They split it into small amounts, pass it through many accounts and move it across borders so the trail is hard to follow.

No person can watch every payment. So the bank uses computer programs that watch for odd patterns, and when they spot one, they raise a flag for a human to look at. Checking the customer's identity at the start, watching their payments afterwards and checking names against official lists of banned people are the three main jobs. Together this work is called **financial crime detection**, and the money-laundering part of it is usually shortened to **AML**, for anti-money laundering.

?? What does a bank's monitoring system usually produce when it sees something odd?
- A court verdict.
- *An alert that a human investigator reviews.
- An automatic freeze on every account.
- A refund to the customer.
>> Systems flag unusual patterns; people decide whether the activity is really suspicious.

## 2
**Financial crime detection** is the set of checks a bank runs to stop its accounts being used for crime. In plain terms it has four parts.

- **Know your customer (KYC)**: when you open an account, the bank checks who you are, what you do and who really owns the company if you are a business. It repeats the checks if your situation changes.
- **Sanctions screening**: names of customers and of the people on the other end of payments are compared against official lists of people and organisations that may not be dealt with.
- **Transaction monitoring**: payments are watched for patterns that look like laundering, such as rapid movement of money in and out with nothing kept, or amounts that seem designed to stay under a reporting level.
- **Fraud and identity checks**: signals such as how a person types or holds their phone (behavioural biometrics) help tell the real customer from someone using stolen details.

When something looks wrong, an investigator reviews it and, if the suspicion stands, files a suspicious activity report with the national authority. Banks do this because the law requires it.

**Money laundering** has three classic stages: **placement** (getting dirty cash into the system), **layering** (moving it around to hide the origin) and **integration** (using it as if it were clean).

**What it is not.** It is not the same as card fraud detection, where the question is whether this payment is really the cardholder's. Laundering is usually spread over many payments, and often each one is perfectly legal on its own. The danger is in the pattern.

**How to think about it.** Think of it as searching for rare needles with a magnet that also picks up lots of ordinary pins. The needles are very few, so the models must cope with [[imbalance|rare events]]. The magnet works by [[anomaly|finding the unusual]]. And the needles hide in chains of accounts, so [[graph-db|graph analysis]] follows connections that single-payment checks miss. It is one of the largest uses of [[ai-finance|AI in finance]].

?? Why is money laundering harder to spot than a single stolen-card payment?
- Launderers never use banks.
- *The crime is often a pattern across many payments or accounts, each of which may look normal on its own.
- Laundered money is always large.
- Banks cannot see transactions.
>> Laundering hides in structure and timing, not in any one payment.

## 3
**Rules first.** Most banks start with fixed rules, because regulators and investigators can read them. A typical rule for **structuring** (also called smurfing, splitting amounts to stay below a reporting level). The figures are only an illustration; each bank sets its own:

*Alert if a customer makes three or more cash deposits in five days, each between 90% and 100% of £10,000, and the total is over £25,000.*

Take a customer who deposits £9,400, £9,200 and £9,500 on three days in a row. Each is between £9,000 and £10,000, and the total is $9{,}400 + 9{,}200 + 9{,}500 = 28{,}100$, which is over £25,000. The rule fires.

**Models add shape.** A model compares each customer to similar customers (same kind of job, same size of business). A shop that suddenly moves ten times its usual monthly turnover, or an account that receives money and sends nearly all of it onward within hours, stands out ([[anomaly]]).

**Why most alerts are false alarms.** The numbers below are made up to show the effect. Suppose a bank has 1,000,000 customers and 1 in 1,000 is truly suspicious, so 1,000 customers. A rule catches 80% of them (800) and wrongly flags 2% of the innocent (2% of 999,000 = 19,980).

| | Flagged |
|---|---|
| Truly suspicious | 800 |
| Innocent | 19,980 |
| Total alerts | 20,780 |

Only $800 / 20{,}780 \approx 3.9\%$ of the alerts are real. That is not a bad rule. It is what happens when the thing you look for is rare ([[precision-recall]], [[imbalance]]).

**Names.** Screening compares names that may be spelled differently. "Mohammed" and "Muhammad" differ by two letters (o to u, e to a), so their edit distance is 2 out of 8 letters, a similarity of 0.75. A bank sets a threshold: above it, the match goes to a person ([[thresholds]]).

?? In the made-up example, why are only about 3.9% of alerts real even though the rule catches 80% of the criminals?
- The rule is badly broken.
- *Truly suspicious customers are so rare that even a small false-alarm rate on the innocent majority produces far more false alerts than real ones.
- Investigators ignore real alerts.
- The model is trained on too little data.
>> 800 real alerts are swamped by 19,980 false ones because there are about 999 innocent customers for every suspicious one.

## 4
Real systems stack several layers. A short sketch of four of them:

```python
import pandas as pd
from sklearn.ensemble import IsolationForest
import networkx as nx
from rapidfuzz import fuzz

# 1. Rule: structuring just under a reporting level
d = deposits[(deposits.amount >= 9000) & (deposits.amount < 10000)]
hits = (d.groupby("customer_id")
          .rolling("5D", on="date")["amount"].agg(["count", "sum"])
          .query("count >= 3 and sum > 25000"))

# 2. Model: customers that look unlike their peers
feats = ["in_value_30d", "out_value_30d", "pass_through_ratio", "n_counterparties"]
iso = IsolationForest(contamination=0.001, random_state=0).fit(X[feats])
X["score"] = -iso.score_samples(X[feats])

# 3. Graph: accounts that share a device, address or phone number
G = nx.Graph(shared_attribute_edges)
rings = [c for c in nx.connected_components(G) if len(c) >= 5]

# 4. Names: fuzzy match against a sanctions list
match = fuzz.token_sort_ratio("Muhammad Al Rashid", "Mohammed Rashid Al") / 100
```

**What the pieces do.**

- **Rules** are transparent and easy to defend to a regulator, but easy to dodge once known and noisy.
- **Unsupervised models** such as isolation forests need no labels, which matters because confirmed cases are few ([[anomaly]]).
- **Supervised models** use past investigator decisions as labels, often gradient boosting on features. The labels are biased: you only know the outcome of cases the old system flagged.
- **Graph features** count shared devices, shortcuts through intermediaries and money cycles. Graph neural networks learn from the network directly ([[gnn]], [[graph-data]], [[knowledge-graphs]]).

**Tuning and debugging.**

- Choose thresholds by investigator capacity and risk appetite, not only by a score: if a team can review 500 alerts a day, that is the budget ([[thresholds]], [[cost-sensitive]]).
- Test a rule by "below the line" sampling: review a sample of cases just under the threshold to see what it misses.
- Watch for [[drift]]. Criminals change tactics, and new products open new routes.
- Keep an audit trail. Models in this area fall under [[model-risk]] rules, so each needs documentation, validation and monitoring, and investigators need reasons they can read ([[explain-predictions]]).
- Check for unfair effects: customers from certain countries or backgrounds should not be flagged more only because of who they are ([[fairness]]).

?? Why is "below the line" sampling used when tuning a monitoring threshold?
- To make the alerts shorter.
- *To review cases just under the threshold and find out what the current setting is missing.
- To remove all rules.
- To train the sanctions list.
>> Alerts only show what was flagged; sampling below the cut-off reveals the cases the threshold lets through.

## 5
**Why labels are weak.** A "positive" is usually a case an investigator escalated, not a proven laundering case, and most laundering is never found. Models trained on those labels learn what the old system and the old investigators already noticed. Evaluating real recall is hard because no one knows the true total.

**Graphs.** Weber and colleagues (2019) built a labelled graph of bitcoin transactions, the Elliptic dataset, and tested graph convolutional networks for spotting illicit ones; it became a common test. A lack of real bank data has led researchers to build synthetic ones: Altman and colleagues (2023) released simulated transaction networks built with a generator that models laundering patterns, so that methods can be compared without exposing any customer's data.

**Sharing across banks.** One bank sees only its own side of a chain of payments. Launderers use several banks on purpose. Public-private partnerships, such as the UK's Joint Money Laundering Intelligence Taskforce (started in 2015), let banks and law enforcement share leads. Singapore's regulator launched a platform in 2024 for banks to share risk information on customers under set conditions. Privacy-preserving methods, such as federated learning and secure computation, are being tested to let banks learn from each other's data without handing it over.

**New threats.** Fake identities made with generative models, cloned voices and fake documents make identity checks harder. Instant payments leave less time to stop a transfer.

**Language models.** They are being tried to draft the narrative of a suspicious activity report, summarise a customer's history and read news for adverse information. The risks are errors ([[hallucination]]) and the need to show a regulator why a decision was made.

Open: how to measure true detection when ground truth is missing, how to cut false alarms without missing real cases, how to share intelligence across banks without breaking privacy law, and how to keep up with criminals who adapt.

?? Why is it hard to measure how many launderers a monitoring system really misses?
- Banks refuse to measure it.
- *Most laundering is never discovered, so the true total is unknown and labels only cover the cases that were caught.
- Models cannot be tested.
- Investigators always agree.
>> Without ground truth about the undetected cases, recall cannot be measured directly.

@@ credit-scoring
say: A credit score turns a person's borrowing history and details into an estimate of how likely they are to repay, and the lender compares that estimate with a cut-off to approve, decline or price the loan.
mixup: A credit score is not a measure of how good a person is or how rich they are. It is a prediction of repayment, built from past patterns in groups of borrowers, and different lenders and agencies use different scores.
real: Bill Fair and Earl Isaac founded the company Fair, Isaac in 1956 to sell statistical scoring to lenders. In 1989 it launched the general-purpose credit score now known as the FICO score, which in its usual form runs from 300 to 850. Banks and card lenders in the United States adopted such scores widely, and they replaced much of the loan officer's personal judgement with a number computed the same way for everyone.

## 1
Imagine lending your bike to someone. Would you ask first? Probably. You would think: have they returned things before? Do they live nearby? Have they ever lost something of mine? You do not know for sure, but you form a feeling about how likely it is to come back.

A bank lending money does the same, millions of times a year, and cannot rely on a feeling. It looks at records of many past borrowers: who paid on time, who fell behind, who never paid at all. Then it builds a formula that links facts about a person (how long they have had accounts, whether they pay bills late, how much they already owe) to how likely they were to repay.

The result is a **credit score**: a number that says, roughly, how risky this lender thinks you are. Apply for a loan, and the bank can work out your score in a second, which is how it can answer so fast.

?? Why can a bank decide on a loan in seconds?
- A person phones everyone you know.
- *A model already built from past borrowers scores your details instantly.
- It guesses randomly.
- It waits for the post.
>> The hard work of learning from past borrowers is done in advance, so scoring a new applicant is a quick calculation.

## 2
**Credit scoring** estimates the chance that a borrower will fail to repay, called the **probability of default** (PD), from information about them. The lender then turns that into a decision.

**What goes in.** Your credit file from agencies (payment history, balances, how much of your limit you use, length of history, recent applications), plus the application itself (income, job, the loan you want) and, for existing customers, how you use your account.

**What comes out.** A probability, often shown as a **score**: a number on a scale where higher means safer. The lender also decides what to do with it:

- approve or decline,
- set the interest rate and credit limit (risk-based pricing),
- send a borderline case to a person.

**Why it matters.** Lenders score almost every card, loan, mortgage and many phone and rental applications. A score can decide whether you are accepted and how much you pay.

**What it is not.** It is not a judgement of your worth, and it is not one universal number. Lenders and agencies each have their own scores. It also does not decide alone: affordability checks, fraud checks and the lender's policy rules apply as well.

**The right to a reason.** In many countries, a lender must tell a declined applicant the main reasons. In the United States, the Equal Credit Opportunity Act requires notice of the reasons for an adverse decision. In the EU, Article 22 of the GDPR restricts decisions made only by automated means that significantly affect people. In the UK, reforms that took effect in February 2026 allow such decisions in more cases, but lenders must still tell people, let them put their side, offer a human review and let them challenge the decision. So the score must be [[explain-predictions|explainable]].

**How to think about it.** A scorecard is a [[classification]] model with a cut-off. The classic one is a [[logistic]] regression turned into points. The business then chooses the cut-off by weighing the cost of a bad loan against the profit from a good one ([[thresholds]]). It is one of the oldest uses of statistics in [[ai-finance|banking]].

?? What does a probability of default measure?
- How wealthy a person is.
- *The estimated chance that a borrower will fail to repay.
- How many accounts a person has.
- The interest rate a bank pays.
>> It is a prediction of repayment failure, which the lender turns into a decision.

## 3
**A scorecard works in log-odds.** A logistic model gives the log of the odds of repaying versus defaulting. Lenders rescale it so people can read it as points. Pick two settings: a base score of 600 means odds of 50 to 1 of repaying, and every 20 points doubles the odds ("points to double the odds", PDO).

- Factor: $20 / \ln 2 \approx 28.85$
- Offset: $600 - 28.85 \times \ln 50 = 600 - 28.85 \times 3.912 \approx 487.1$

Score $= 487.1 + 28.85 \times \ln(\text{odds of repaying})$.

Take an applicant whose model probability of default is 2%. Odds of repaying are $0.98 / 0.02 = 49$. Then $\ln 49 \approx 3.892$ and the score is $487.1 + 28.85 \times 3.892 \approx 599$. If the probability were 4%, the odds are $0.96/0.04 = 24$, $\ln 24 \approx 3.178$, and the score is about 579. Doubling the risk costs about 20 points, as designed.

**From score to decision.** Suppose, illustratively, that a repaid loan earns £600 of interest and a defaulted one loses £4,500. Lend only if the expected gain is positive:

$$(1 - p) \times 600 - p \times 4500 > 0 \;\Rightarrow\; p < \frac{600}{600 + 4500} \approx 11.8\%$$

So this lender's cut-off is a default probability of about 11.8%. A cheaper loss or a higher margin would move it.

**Expected loss.** Banks also size losses as PD × LGD × EAD: the probability of default, the share lost if it happens (loss given default) and the amount owed at the time (exposure at default). With PD 2%, LGD 45% and £10,000 owed: $0.02 \times 0.45 \times 10{,}000 = £90$.

?? In the illustration, a repaid loan earns £600 and a default loses £4,500. What is the break-even probability of default?
- 600 / 4,500 = 13.3%
- *600 / (600 + 4,500), about 11.8%
- 4,500 / 5,100, about 88%
- 50%
>> Break-even is where $(1-p)\times 600 = p \times 4500$, which gives $p = 600/5100$.

## 4
**Building a scorecard.**

```python
import numpy as np, pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score

# X: binned features (for example payment history in four bands), y: 1 if defaulted
model = LogisticRegression(C=1.0, max_iter=1000).fit(X_train, y_train)
p = model.predict_proba(X_test)[:, 1]
auc = roc_auc_score(y_test, p)
gini = 2 * auc - 1                         # the usual credit-industry summary

pdo, base_score, base_odds = 20, 600, 50
factor = pdo / np.log(2)
offset = base_score - factor * np.log(base_odds)
score = offset + factor * np.log((1 - p) / p)
```

**Standard practice.**

- **Binning and weight of evidence**: continuous variables are cut into bands, each given a log-odds value, so the model stays monotone and readable. This is why a scorecard can print "points per band" ([[logistic]]).
- **Measures**: Gini or AUC for ranking ([[roc-auc]]), the KS statistic for separation, calibration of predicted against observed default rates by score band ([[calibration]]).
- **Stability**: a population stability index compares today's applicants with the development sample ([[drift]]).
- **Reject inference**: you never see repayment for people you declined, so the data covers only accepted applicants, and a model built on it can be biased. Techniques estimate what the rejected would have done.
- **Challengers**: gradient boosting and random forests ([[boosting]], [[random-forests]]) often rank a little better than a plain scorecard. They need explanation tools and monotonic constraints so that, for example, more late payments never raise the score.
- **Reasons**: adverse-action reasons are produced from the points lost against the best band, or from attribution methods such as SHAP ([[explain-predictions]]).
- **Governance**: models are validated independently and monitored under [[model-risk]] rules. In bank capital rules, PD, LGD and EAD models feed the loss figures banks must hold capital against.

**Fairness checks.** Compare approval and default rates across groups protected by law, check that proxies such as postcode are not standing in for protected traits, and look for less discriminatory alternatives ([[fairness]], [[fairness-definitions]]).

?? Why does a lender often add monotonic constraints to a boosted model for credit?
- To make training slower.
- *So the score moves in a sensible direction, for example more missed payments never improve it, and reasons stay explainable.
- To remove the need for validation.
- To use more features.
>> Constraints keep behaviour consistent with common sense and make the decision easier to explain and defend.

## 5
**Does machine learning help?** Lessmann and colleagues (2015) compared many classification methods on credit data and found that several modern ones ranked borrowers better than plain logistic regression, though the gains varied. Khandani, Kim and Lo (2010) applied machine learning to a bank's consumer data and found it could cut losses by predicting risk earlier from account behaviour. Whether a small gain in ranking justifies a loss of simplicity is a live argument. Rudin (2019) argued that for high-stakes decisions, one should use models that are readable by design, not explain black boxes after the event.

**Who gains?** Fuster, Goldsmith-Pinkham, Ramadorai and Walther (2022) studied US mortgages and found that more flexible models changed who gets credit: some groups gained, but the gains were uneven, and some groups lost out relative to a simpler model. Bartlett, Morse, Stanton and Wallace (2022) found that, in US mortgages, lenders using algorithms discriminated less than face-to-face lending, but still charged some minority borrowers more.

**New data.** Berg, Burg, Gombović and Puri (2020) showed that simple "digital footprint" data, such as the type of device and email provider used to apply, predicted default about as well as a traditional credit score in their sample, and added information when combined. Open banking lets people share transaction data, which helps those with a thin credit file but raises privacy and fairness questions.

**Rules are moving.** The EU AI Act treats AI that assesses the creditworthiness of individuals as a high-risk use, except where it is used to detect fraud, which brings duties on data quality, documentation, human oversight and transparency. A 2026 amendment moved the date those duties apply from August 2026 to December 2027. Regulators in several countries are asking how firms test for bias and give reasons when models are complex.

**Feedback.** A lender's decisions change who borrows and who defaults, so the data a future model learns from is shaped by the old model. Fairness measures can also conflict with each other: no model can usually satisfy every definition at once when groups differ in base rates (Hardt, Price and Srebro, 2016, proposed equality of opportunity as one workable choice).

Open: whether better accuracy can come without losing reasons people can use, how to learn from rejected applicants, and how to measure and reduce unfairness when the data reflects a history of unequal access to credit.

?? What did Fuster and colleagues (2022) find about more flexible models for mortgage lending?
- Everyone gained equally.
- *Gains were uneven across groups, and some groups lost out relative to a simpler model.
- They made lending impossible.
- They removed all default risk.
>> Better average prediction can shift who gets credit and on what terms, so it needs separate checking.

@@ customer-analytics
say: Customer analytics predicts what each customer is likely to be worth, whether they will leave and which offer might change what they do, so that a firm spends effort where it makes a difference.
mixup: Predicting who is likely to buy is not the same as knowing who an offer will persuade. Sending a discount to people who would have bought anyway wastes money, which is why the best systems estimate the change an offer causes, not just the chance of a purchase.
real: In 1995 the British supermarket Tesco launched its Clubcard loyalty scheme, with analysis by the data firm dunnhumby, founded by Clive Humby and Edwina Dunn. Card swipes gave Tesco a record of what each household bought, which let it group customers by habits and tailor the vouchers it mailed them. The scheme became a much-studied example of using purchase data to decide who gets which offer.

## 1
Picture a baker who knows every customer by name. She knows that Mrs Patel comes in every Saturday for bread and never needs a nudge. She knows the student who bought a cake once and might never come back. She knows the man who only buys when there is a sale. She does not give every customer the same treatment. She spends her smiles, free samples and attention where they will matter most.

A big firm cannot know a million customers by name. **Customer analytics** is the computer version of the baker's memory. It looks at what each customer has done (bought, paid, called, clicked, left) and makes predictions: how much will this person be worth over the years, are they about to leave, and what should we show them next?

The aim is to put effort where it changes what a customer does, instead of where it is wasted.

?? What is customer analytics trying to do?
- Replace every shop assistant.
- *Predict each customer's value and likely behaviour so effort goes where it helps most.
- Count how many customers a shop has.
- Make prices lower for everyone.
>> It turns customer history into predictions that decide who gets attention and which offer.

## 2
**Customer analytics** is a set of predictions about individual customers, used to decide what to do next.

**The usual questions.**

- **Customer lifetime value (CLV)**: how much profit will this customer bring over the whole relationship?
- **Churn**: how likely is this customer to leave, and when? Banks, telecoms firms and subscription services care a great deal.
- **Propensity**: how likely is this customer to take a given product or offer?
- **Next best action** (or next best offer): of all the things we could do for this customer now, such as a product, a message, a call or nothing, which is best?
- **Uplift**: how much does an action change this customer's behaviour, compared with doing nothing?

**Where you meet it.** Banks, shops and telecoms firms rank customers by predicted value and choose offers for each. The emails, vouchers and "you might like" messages you receive are usually chosen this way.

**What it is not.** It is not just a report on the past. It is a prediction aimed at a decision. It is also not the same as a recommender, which suggests items to someone browsing, though next-best-offer systems use [[recommenders]] ideas.

**How to think about it.** Questions like "will this customer leave?" or "will they take this offer?" are [[classification]] problems. "When will they leave?" is a [[survival-analysis|survival]] problem. But the sharpest question is causal: would this person behave differently because of our action? Only a controlled experiment ([[ab-test]]) can answer that, which is why uplift modelling is built on randomised tests. Done badly, the whole field optimises the wrong thing.

?? Which question does uplift modelling ask?
- Who is most likely to buy?
- *Whose behaviour will change because of the offer?
- Who is the richest customer?
- Who has bought the most?
>> Uplift is the difference an action makes, not the raw chance of a purchase.

## 3
**Customer lifetime value by hand.** Suppose a customer brings £40 profit in a year, stays each year with probability 0.8, and we discount future money at 10% a year. Counting this year's £40 now, then £40 later with chance 0.8 each year:

$$\text{CLV} = 40 \times \sum_{t=0}^{\infty} \left(\frac{0.8}{1.1}\right)^t = \frac{40}{1 - 0.8/1.1} = \frac{40}{0.2727} \approx £146.67$$

Without discounting it would be $40/(1-0.8) = £200$: the customer stays five years on average. The lower figure reflects that money in the future is worth less. Raise retention to 0.9 and the discounted value is $40/(1 - 0.9/1.1) = 40/0.1818 = £220$: a small gain in loyalty is a big change in value.

**Why propensity is not enough: an uplift example.** All numbers are made up. A shop sends a voucher to a random 1,000 customers and holds back a random 1,000 as a control group. In a separate test, it sends vouchers only to 1,000 customers its model picked as persuadable, and holds back 1,000 similar customers. Each voucher costs £2 to send, and each extra purchase earns £30.

| Segment | Bought (voucher) | Bought (no voucher) | Uplift |
|---|---|---|---|
| Everyone | 120 of 1,000 (12%) | 100 of 1,000 (10%) | 2 points |
| Persuadables | 300 of 1,000 (30%) | 200 of 1,000 (20%) | 10 points |

Whole group: 20 extra purchases earn $20 \times 30 = £600$, but sending 1,000 vouchers costs £2,000. Net: $-£1{,}400$. Persuadables only: 100 extra purchases earn £3,000, minus £2,000 for the vouchers, net $+£1{,}000$.

The point is not the figures. It is that the best customers to target are those the offer changes, not those most likely to buy. Four types of customer are often described: persuadables (offer helps), sure things (buy anyway), lost causes (never buy) and "sleeping dogs" (an offer might make them leave, for example by reminding them to cancel).

?? In the example, why does the whole-group voucher lose money while the persuadables-only one makes money?
- Persuadables are cheaper to reach.
- *The offer causes more extra purchases per voucher among persuadables, so the extra profit outweighs the cost.
- Vouchers are free to persuadables.
- The control group is bigger.
>> £600 of extra profit does not cover £2,000 of vouchers, while £3,000 does cover £2,000.

## 4
**Pieces of a system.**

- **CLV models**: simple counting models such as the BG/NBD model (Fader, Hardie and Lee, 2005) predict the number of future purchases for non-contractual customers, such as shoppers, from how often and how recently they bought. Contractual customers (subscribers, account holders) suit [[survival-analysis]].
- **Churn models**: gradient boosting on usage and service history is the usual starting point ([[boosting]]). Define churn carefully: a window, such as no activity for 90 days.
- **Next best action**: a ranking of actions per customer, filtered by rules (do not contact more than twice a week, respect opt-outs, do not offer credit to someone in difficulty).
- **Uplift models**: estimate the effect of an offer per person.

```python
# Two-model ("T-learner") uplift: fit one model on treated, one on control
from sklearn.ensemble import GradientBoostingClassifier
m_t = GradientBoostingClassifier().fit(X[treated], y[treated])
m_c = GradientBoostingClassifier().fit(X[~treated], y[~treated])
uplift = m_t.predict_proba(X_new)[:, 1] - m_c.predict_proba(X_new)[:, 1]
target = uplift * margin > cost          # send only where expected gain beats cost
```

Libraries include CausalML (from Uber), EconML (from Microsoft) and scikit-uplift.

**Common failures.**

- **Training on non-random targeting**: if past offers went only to likely buyers, the data cannot show what would have happened without them. You need a randomised holdout.
- **Evaluating the wrong thing**: AUC for churn can look good while uplift is useless. Use uplift curves or Qini curves, and measure real profit in a live test ([[ab-test]], [[business-metrics]]).
- **Leakage**: features recorded after the customer started to leave, such as a cancelled direct debit, make the model look better than it is.
- **Drift**: customer behaviour shifts with seasons, prices and competitors ([[drift]]).
- **Over-contact and fairness**: treating customers differently can become unfair, for example offering vulnerable customers products that do not suit them. In the UK, the FCA's Consumer Duty, in force from 2023, requires financial firms to aim for good outcomes for retail customers ([[fairness]]).

?? Why does a randomised holdout matter when building an uplift model?
- It makes the model smaller.
- *Without a group that did not get the offer, the data cannot show what customers would have done anyway.
- It removes the need for features.
- It guarantees higher AUC.
>> Uplift is a comparison with what would have happened without the action, and only a control group measures that.

## 5
**Counting models.** Schmittlein, Morrison and Colombo (1987) proposed the Pareto/NBD model of repeat buying, in which customers buy at random times until they quietly drop out. Fader, Hardie and Lee (2005) made a simpler version, BG/NBD, that is easy to fit and became a standard.

**Uplift and causal methods.** Radcliffe and Surry (2011) described tree methods built to split customers by difference in response. Athey and Imbens (2016) and Wager and Athey (2018) developed causal trees and causal forests, which estimate effects that differ between people along with measures of how sure the estimate is. Künzel and colleagues (2019) compared "meta-learners" that turn ordinary prediction models into effect estimators. Chernozhukov and colleagues (2018) showed how to combine flexible machine learning with valid statistical estimates of effects ("double machine learning"). Public data sets, such as the Hillstrom email test and the Criteo uplift data set (Diemert and colleagues, 2018), let researchers compare methods.

**From one action to a sequence.** Next best action is really a decision made again and again. Bandit and reinforcement-learning methods learn which action to pick while still earning money ([[bandits]]), but they need care when actions today change how customers behave tomorrow, such as discounts that teach customers to wait for sales.

**Short-term gain, long-term cost.** Optimising this month's response can erode trust, or value over a lifetime. Measuring long-term effects needs long experiments or surrogate measures, both hard.

**Privacy and limits.** Data protection law limits the use of personal data and automated profiling. Tracking is also being restricted by browsers and platforms, so firms use less data and more aggregated tests.

Open: reliable estimates of long-run customer value, uplift with little data and many treatments, and how to be both personal and fair.

?? What do causal forests (Wager and Athey, 2018) estimate?
- The total number of customers.
- *How the effect of an action differs between individuals, with a measure of uncertainty.
- Only the average effect across everyone.
- The price of a product.
>> They adapt random forests to find groups of people who respond differently and quantify how sure the estimates are.

@@ dynamic-pricing
say: Dynamic pricing sets a price that moves with demand, stock, competitors and how price-sensitive buyers are, using models learned from past sales and checked with live tests.
mixup: Dynamic pricing is not the same as charging each person the most they would pay. Most schemes change prices over time, by time of day, season or stock, for everyone who sees them. Personalised pricing, where two people see different prices for the same thing, is a separate and more contested practice.
real: In December 2014, during a hostage siege in a Sydney cafe, Uber's automatic surge pricing raised fares sharply for people trying to leave the city centre. After a public outcry, Uber backed away from the surge, offered free rides out of the city centre and refunded the higher fares. The episode made companies and regulators think harder about when an algorithm should be allowed to raise prices as demand spikes.

## 1
Think about a seaside ice-cream van. On a hot Saturday there is a long queue and he may put the price up a little. On a rainy Tuesday, with ice creams melting in the freezer, he might knock something off to tempt people over. He is changing the price to match how many people want one.

Airlines, hotels, taxi apps and online shops do the same, but with computers and many more factors. Seats on a flight cost more when few are left or when it is close to the day. A taxi app charges more when lots of people want rides and few cars are free.

A computer can try new prices, watch what happens to sales and learn which prices work best. This is **dynamic pricing**. It explains why a price you saw earlier may be different when you look again.

?? Why might a flight cost more when you look again later?
- The airline forgot the first price.
- *Demand rose or seats sold, so the system moved the price up.
- Prices only change at midnight.
- The aeroplane got bigger.
>> Prices are adjusted continuously as demand, stock and timing change.

## 2
**Dynamic pricing** (also called price optimisation, revenue management or yield management) means choosing prices that change over time to earn the most from limited goods or services.

**What moves the price.**

- **Demand**: forecast and live (a holiday, a big match, a sudden rush).
- **Stock and capacity**: the fewer seats, rooms or items remain, the higher the price tends to be. Things that perish, like an empty seat on a departing plane, lose all value at take-off, so selling them cheap is better than not at all.
- **Competitors**: price comparison sites make rivals' prices visible.
- **Price sensitivity**: some customers shop around and some do not, and different times of day or channels attract different groups.
- **Goals and limits**: a target profit, a lowest price, fairness rules and legal limits.

**Where you meet it.** Airlines, hotels, ride-hailing apps, online shops, event tickets, supermarkets (markdowns on food near its date) and energy tariffs. Airlines began using computerised revenue management after US deregulation of airline fares in 1978.

**What it is not.** It is not a person at a desk changing prices by hand, and it is not necessarily unfair. But it can feel unfair, especially surge pricing in an emergency or prices that seem to depend on who you are.

**How to think about it.** Pricing is a prediction problem with a decision on top. A model of [[regression|how many units sell at each price]] gives the demand curve. The slope of that curve is the [[elasticity]]: how much demand falls when price rises. A [[time-series|forecast]] of demand by day and season says how many buyers will arrive. And since the demand curve is never known exactly, the system must try prices while still earning money, an explore-or-exploit trade-off ([[bandits]]).

?? What is price elasticity?
- The speed at which a price changes.
- *How much demand falls when the price rises.
- The cost of making a product.
- The time a shop is open.
>> Elasticity measures buyers' sensitivity to price, the key input to choosing a price.

## 3
**Finding the best price by hand.** Suppose demand for a product is $q = 200 - 2p$ (units sold at price $p$ pounds), and each unit costs £20 to make. Profit is $(p - 20)(200 - 2p)$.

| Price | Units sold | Profit |
|---|---|---|
| £50 | 100 | $30 \times 100 = £3{,}000$ |
| £60 | 80 | $40 \times 80 = £3{,}200$ |
| £70 | 60 | $50 \times 60 = £3{,}000$ |

The best price is £60. (Setting the slope of profit to zero gives $200 - 2p - 2(p-20) = 0$, so $p = 60$.)

**Elasticity at £60.** $\varepsilon = \frac{dq}{dp}\cdot\frac{p}{q} = -2 \times \frac{60}{80} = -1.5$. A 1% rise in price cuts sales by about 1.5%. A handy check: the best markup satisfies $\frac{p - c}{p} = \frac{1}{|\varepsilon|}$, and indeed $(60-20)/60 = 0.667 = 1/1.5$.

**Demand moves, so the price moves.** On a busy day, demand becomes $q = 260 - 2p$. Profit is $(p-20)(260-2p)$; the best price is $p = 75$, selling 110 units for a profit of $55 \times 110 = £6{,}050$. Keeping the £60 price would give $40 \times 140 = £5{,}600$. The system earns more by moving the price with demand.

**A trap.** Prices usually rise when demand is high. If you fit a line to past prices and sales without care, high prices come with high sales, and the model may wrongly say that raising prices increases demand. This is why teams run price experiments or use methods that separate the effect of price from the effect of demand.

?? In the example, why does the best price rise from £60 to £75 when demand shifts up?
- Costs went up.
- *With more buyers at every price, the profit-maximising point moves to a higher price.
- The model rounds up.
- Elasticity became zero.
>> The demand curve moved out, and the maximum of $(p-20)\times q$ moved with it.

## 4
**A basic pipeline.**

1. **Forecast** demand for each product and day from history, season, events and weather ([[time-series]]).
2. **Estimate elasticity**, often with a log-log model where the coefficient on log price is the elasticity.
3. **Optimise** price under constraints: floors and ceilings, stock, brand rules, no change bigger than a set percentage per day.
4. **Test** live and learn.

```python
import numpy as np, statsmodels.api as sm
# log-log demand model: coefficient on log(price) is the elasticity
X = sm.add_constant(np.column_stack([np.log(price), is_weekend, holiday, np.log(competitor_price)]))
fit = sm.OLS(np.log(units), X).fit()
elasticity = fit.params[1]                       # e.g. around -1.5

# choose the price that maximises expected profit on a grid
grid = np.linspace(cost * 1.1, cost * 4, 200)
def profit(p): return (p - cost) * np.exp(fit.predict(make_X(p)))
best = grid[np.argmax([profit(p) for p in grid])]
```

**Learning while earning.** A pricing bandit treats each price as an arm. Thompson sampling, for example, keeps a belief about each price's sales and picks a price in proportion to the chance that it is best ([[bandits]]). Ferreira, Simchi-Levi and Wang (2018) applied Thompson sampling to pricing with limited stock.

```python
# Beta-Bernoulli Thompson sampling over 5 candidate prices (conversion = bought or not)
draws = [np.random.beta(a[i] + 1, b[i] + 1) * prices[i] for i in range(5)]   # expected revenue draw
choice = int(np.argmax(draws))
```

**Failure modes and fixes.**

- **Confounded history**: use randomised price tests, or instruments such as cost shocks.
- **Cannibalisation**: a cheaper size can pull sales from a dearer one; model products together.
- **Competitor reaction**: if rivals match your price instantly, the demand curve you measured is not the one you face.
- **Reference prices**: customers remember prices and feel cheated by rises; test for long-run effects on trust, not only on today's sales.
- **Guardrails**: caps in emergencies, human review of large moves, and logs so every price can be explained later.
- **Fairness and law**: personalised prices raise questions of discrimination and consumer law. In the EU, a 2019 directive, applied from 2022, requires shops to tell consumers when a price has been personalised using automated decision-making.

?? Why does a log-log demand model make elasticity easy to read?
- It removes the need for data.
- *The coefficient on log price is the elasticity, the percentage change in sales per percentage change in price.
- It always gives a value of 1.
- It predicts competitor prices.
>> In a model with logs on both sides, the slope on log price is a constant elasticity.

## 5
**Learning to price.** Dynamic pricing now uses bandits and reinforcement learning, especially where stock is limited and prices interact across products and days. Ferreira, Simchi-Levi and Wang (2018) showed the idea of Thompson sampling for pricing with limited inventory, and practitioners test such methods in live experiments.

**Algorithms that learn to collude.** Calvano, Calzolari, Denicolò and Pastorello (2020) put simple Q-learning pricing agents into a simulated market and found they learned to keep prices above the competitive level, using patterns that punished a rival who cut prices, with no communication between them. This showed that competition law may need to deal with algorithms that arrive at high prices by themselves. In 2024 the US Department of Justice sued RealPage, a company selling rent-setting software, alleging that landlords sharing data through it was a way of coordinating rents. In November 2025 the company agreed a settlement, which needs a court's approval, to stop using rivals' non-public data to set rents. Competition authorities in the US, the UK and the EU have published concerns about this kind of algorithmic coordination. How to prove agreement when no one agreed is unsettled.

**Personalised pricing.** With detailed data on each customer, a firm could in principle set prices that vary by person. Regulators and researchers ask when this is fair, when it harms consumers and how to detect it. Firms often avoid it because customers dislike it.

**Surge pricing in public view.** Economists argue that higher prices at times of shortage bring more supply and give the cars or seats to those who value them most. Critics note that willingness to pay depends on income, and the Sydney episode shows how quickly the public rejects it in a crisis. Rules now often cap prices in declared emergencies.

**Hard technical problems.** Estimating causal demand curves from observational data, handling products with little history, adapting when the market shifts, and planning prices over many days when today's price changes tomorrow's demand ([[bandits]], [[time-series]]).

Open: how to design pricing algorithms that earn money without learning to collude, how to detect it if they do, and how to keep dynamic prices acceptable to the people paying them.

?? What did Calvano and colleagues (2020) find in their simulations of pricing algorithms?
- Algorithms always lowered prices.
- *Simple learning agents, with no communication, learned to keep prices above the competitive level.
- Algorithms could not learn at all.
- Human pricers always beat algorithms.
>> It showed that tacit collusion can emerge from independent learning, which challenges how competition law works.

@@ ai-finance
say: Banks and insurers use machine learning mainly for fraud, credit, customer service, claims, advice and compliance, and every model that makes decisions must be tested, documented and monitored under model-risk rules.
mixup: AI in finance is mostly not robots beating the stock market. Most of it is quiet work, such as scoring loans, spotting fraud, reading claims and answering customer questions, and it is held to strict rules because mistakes cost people money.
real: In April 2011 the US Federal Reserve and the Office of the Comptroller of the Currency issued supervisory guidance known as SR 11-7 on model risk management. It tells banks to treat every model as something that can be wrong: to document it, have it validated independently of its builders, and keep checking it after launch. It became a reference point for how banks govern models, including machine-learning ones, well beyond the United States, until US regulators replaced it with revised guidance in April 2026.

## 1
Think of a bank as a very large, very careful office. Every day it has to answer thousands of questions. Is this payment really from the customer? Will this person repay a loan? Is this insurance claim genuine? What does this customer want to know? Which transactions look like crime?

For years people and fixed rules did most of this. Now computer programs that learn from past cases do a growing share. They do not replace the whole bank. They sort the work: the clearly fine cases go straight through, the clearly bad ones get stopped, and the doubtful ones go to a person.

Because it is other people's money, banks and insurers are also made to prove their programs are safe to use. A model must be checked before it makes decisions and watched afterwards. That is **AI in finance**: useful pattern-spotting, under supervision.

?? What does a bank usually do with the cases a model is unsure about?
- Approve them all.
- *Pass them to a person to review.
- Throw them away.
- Ask the customer to guess.
>> Models sort routine cases; unclear or high-stakes ones go to people.

## 2
**AI in finance** means the use of machine learning and statistics by banks, insurers, lenders and payment firms to make or support decisions. The main uses:

| Area | The question | See |
|---|---|---|
| Fraud and financial crime | Is this payment, account or customer suspicious? | [[financial-crime]] |
| Credit | Will this borrower repay? | [[credit-scoring]] |
| Customers | Who might leave, and what should we offer? | [[customer-analytics]] |
| Pricing | What should this policy or product cost? | [[dynamic-pricing]] |
| Markets and risk | How much could we lose on a bad day? | [[quant-finance]] |
| Claims | Is this claim valid, and how big will it be? | |
| Service | Can a chatbot answer this question? | |
| Advice | Which portfolio suits this person's goals? (robo-advisers) | |
| Compliance | Does this conversation or trade break the rules? | |

**Insurance.** Insurers use models to price risk, to read photos and documents in claims, to send simple claims for fast payment and to spot fraud. Time-to-event methods matter for lifetimes and claim timing ([[survival-analysis]]).

**Conversational banking.** Banks have chat assistants in their apps that answer account questions, show spending and pass harder issues to staff. Newer ones use [[language-model|language models]].

**Robo-advisers.** Online services that pick and rebalance a portfolio from a few questions about goals and risk. Most use plain rules and standard portfolio theory, not mysterious AI.

**Model risk.** A wrong model can lose money, treat customers unfairly or break the law. So banks apply [[model-risk]] management: keep an inventory of models, document their purpose and limits, have independent validation, monitor performance and set conditions for when a model must be retired.

**Not financial advice.** This page explains how the industry works. It does not tell you what to do with your own money.

**How to think about it.** Finance is a good home for machine learning because decisions repeat millions of times, outcomes are recorded as numbers and small improvements add up. But it is also a hard home: outcomes arrive late (a loan takes years to default), fraudsters adapt, the cases that matter are rare ([[imbalance]]), regulators demand reasons ([[explain-predictions]]), and markets change. The same tools appear everywhere: [[classification]], [[regression]], [[anomaly|anomaly detection]], [[time-series]], and now text models.

?? Why is model risk management a standard part of AI in finance?
- Because banks dislike computers.
- *A wrong model can lose money or treat customers unfairly, so each model must be validated, documented and monitored.
- Because models never change.
- Because regulators write the models.
>> Decisions affect people's money, so mistakes need controls before and after launch.

## 3
**Model risk by hand.** A bank has a fraud model that blocks a card payment if its score is over a threshold. All numbers below are made up.

In a month there are 10,000,000 card payments. 1 in 2,000 is fraud, so 5,000 payments. The model catches 70% (3,500) and wrongly blocks 0.1% of genuine payments: 0.1% of 9,995,000 is 9,995.

| Outcome | Count |
|---|---|
| Fraud stopped | 3,500 |
| Fraud missed | 1,500 |
| Genuine payments blocked | 9,995 |

If the average fraud loss is £300 and each wrongly blocked payment costs £4 in staff time and annoyed customers (a made-up figure), the month's cost is $1{,}500 \times 300 + 9{,}995 \times 4 = 450{,}000 + 39{,}980 = £489{,}980$. Without the model, all 5,000 frauds get through: $5{,}000 \times 300 = £1{,}500{,}000$. The model saves about £1.01 million a month in this illustration.

**What validation asks.**

1. Is the problem and the data sensible? Do the training data match the people and products the model will see?
2. Does it work on data it has not seen? ([[overfitting]])
3. How does it behave when conditions change? ([[drift]])
4. Can we explain its decisions, and are the results fair across groups? ([[explain-predictions]], [[fairness]])
5. What is the fallback if it fails?

**The three lines.** Builders run the model; an independent validation team challenges it; internal audit checks that the process works.

?? In the made-up example, why does blocking 9,995 genuine payments still leave the model worth using?
- Blocked payments cost nothing.
- *The saved fraud losses of about £1.05 million far exceed the small cost of each wrongly blocked payment.
- Genuine payments cannot be blocked.
- The model is free to run.
>> 3,500 × £300 = £1,050,000 saved against £39,980 of blocking costs; the trade-off only works because each block is cheap compared with each fraud.

## 4
**Where the work is.**

- **Data**: customer, account and transaction history are rich but messy. Labels such as "fraud" or "default" arrive weeks or years after the decision, so models are trained on old outcomes ([[drift]]).
- **Methods**: tabular data is usually best handled by gradient boosting and regularised regression, not deep networks. Deep learning is used for images (cheque, ID and damage photos), text and sequences.
- **Decisions**: a score is only useful with a threshold chosen from costs ([[thresholds]], [[cost-sensitive]]).
- **Reasons**: adverse-decision reasons, investigator notes and audit trails ([[explain-predictions]], [[interpretability]]).
- **Monitoring**: input stability, score distributions, approval and alert rates, and delayed outcomes, with alarms and a named owner.
- **Fairness and consumer protection**: tests for unequal outcomes, plus rules on automated decisions.

**Rules to know (outline only).**

| Rule | What it asks |
|---|---|
| SR 11-7 (US, 2011; replaced by revised guidance, SR 26-2, in April 2026) | Define, validate, and govern models; effective challenge |
| PRA SS1/23 (UK, in force from May 2024, updated April 2026) | Model risk principles for banks with approval to use their own risk models, covering techniques that include machine learning |
| EU AI Act (2024, amended 2026) | Credit scoring of individuals is a "high-risk" use, with duties on data, documentation and oversight from December 2027 |
| Data protection law | Limits on solely automated decisions with significant effects |

**Language models in finance.** They are being used to summarise documents, draft replies, search policy manuals ([[rag]]) and help staff write code. Typical controls: keep them away from final decisions, ground answers in approved sources, log everything, and test against [[hallucination]]. Customer-facing assistants add risk: a wrong answer about fees or eligibility can mislead a customer and the firm is still responsible.

**Typical failure modes.**

- A model validated on boom-time data fails in a downturn.
- A fraud model trained on past alerts learns the old system's blind spots.
- A vendor's model arrives as a black box, so the bank cannot validate it.
- An assistant answers confidently and wrongly.

?? What is a weakness of training a fraud model only on past alerts?
- Alerts are always wrong.
- *It learns what the old system already noticed, so it inherits that system's blind spots.
- It makes the model too fast.
- It removes the need for monitoring.
>> Labels come from cases that were flagged and checked, so unflagged fraud is missing from the training signal.

## 5
**Machine learning and prices.** Gu, Kelly and Xiu (2020) tested many machine-learning methods for predicting stock returns from a large set of signals and found that nonlinear methods, such as neural networks and trees, predicted better than linear ones in their data, with most of the gain coming from a modest set of signals such as momentum and liquidity. How much of such a gain survives trading costs and changing markets is debated ([[quant-finance]]).

**Credit and fairness.** Studies such as Fuster and colleagues (2022) show that more flexible lending models change who gets credit in uneven ways ([[credit-scoring]]). Regulators want both accuracy and clear reasons.

**Language models and agents.** Firms are trying language-model assistants for customer service, research summaries, document review, know-your-customer files and coding. Agents that take actions, such as moving data between systems or drafting and sending messages, raise new questions: who is accountable when an agent errs, how to log and limit what it can do, and how to test it ([[agent]]). Regulators in several countries have issued papers on model risk, third-party concentration (many banks relying on the same AI vendor or cloud) and consumer outcomes.

**Systemic risk.** If many firms use similar models or the same vendors, errors and herding can spread. The Financial Stability Board and central banks have discussed AI in this light, including the risk that similar models make the same mistake at once.

**Explainability versus accuracy.** Whether post-hoc explanation is enough for high-stakes decisions, or readable-by-design models should be required, remains argued.

Open: how to validate systems that change after launch, how to test language-model agents for financial tasks, how to keep competition fair when large firms hold the most data, and how regulation should treat decisions made by systems no one can fully inspect.

?? Why do regulators worry about many firms using the same AI models or vendors?
- Because vendors are always dishonest.
- *A shared flaw could cause many firms to make the same mistake at once, and failures could spread across the system.
- Because it reduces fraud.
- Because shared models are always slower.
>> Common dependencies create correlated errors and concentration risk.

@@ quant-finance
say: Banks size market risk with models that turn the history or simulation of price moves into a loss figure, such as value at risk, then stress it with extreme scenarios and check it against what actually happened.
mixup: Value at risk is not the most you can lose. A 99% one-day VaR says that on 99 days in 100 the loss should be smaller than this, and says nothing about how bad the other day can be.
real: In 2012 JPMorgan's chief investment office in London lost more than 6 billion dollars on a large position in credit derivatives, an episode that became known as the London Whale. A US Senate investigation published in 2013 found, among other things, that the bank had changed the way it calculated value at risk for that portfolio in a way that made the risk look smaller just as the positions grew, and that errors in a spreadsheet used in the calculation had added to the problem.

## 1
Imagine you run a fruit stall and want to know how bad a really terrible day could be. You look at the last two years of takings. On most days you earn a normal amount. A few days were awful: rain, a strike, a supplier who never turned up. You line the days up from worst to best. Then you say, "On the worst one day in a hundred I lost at least this much." That figure helps you decide how much cash to keep in the till.

A bank does something similar with its trading positions, but with millions of prices that move every second. It uses past price moves, or thousands of computer-made imagined moves, to estimate how much it could lose in a day. That number is called **value at risk**. It also tries extreme "what if" cases, called stress tests, such as a market crash like 2008.

All of it is **quantitative finance**: using numbers and models to understand prices and risk.

?? What does value at risk try to tell a bank?
- The exact loss it will have tomorrow.
- *A loss figure that should be exceeded only on a small share of days, such as 1 day in 100.
- The most it can ever lose.
- Which shares will go up.
>> VaR is a threshold from the loss distribution, not a worst case.

## 2
**Quantitative finance** applies maths, statistics and computing to prices, risk and trading. This page focuses on market risk, the chance of losing money because prices, rates or exchange rates move.

**The main tools.**

- **Value at risk (VaR)**: the loss that should not be exceeded with a stated probability over a stated period, for example "99% one-day VaR is £5m". Regulators and banks use it to set limits and capital.
- **Expected shortfall (ES)**: the average loss on the days that are worse than the VaR. It answers "how bad when it is bad?"
- **Stress tests**: run the portfolio through chosen extreme scenarios, such as a sharp fall in shares or a jump in interest rates. Bank regulators set common scenarios that banks must pass.
- **Backtesting**: compare the model's predictions with what actually happened. If a 99% VaR is broken far more than one day in a hundred, it is not working.
- **Pricing models**: values for options and other contracts, often found by simulation.
- **Algorithmic trading**: programs that place orders by rules or by models, from market-making to following trends.

**Where you meet it.** Banks report value at risk, run regulator-set stress tests and hold capital against market risk. Pension funds and asset managers use similar measures.

**What it is not.** It is not a prediction of tomorrow's prices, and it is not a guarantee. Models are built on the past, and markets change.

**How to think about it.** Risk is a [[distribution]] of possible losses. You estimate it by looking at history, or by [[monte-carlo|simulating]] thousands of possible futures, using a [[time-series]] model of how prices and their volatility behave. Its numbers must then be tested against reality. It is the quantitative side of [[ai-finance|AI in finance]].

?? How does expected shortfall differ from value at risk?
- It is always smaller.
- *It averages the losses on the days worse than the VaR, so it says how bad the tail is.
- It ignores bad days.
- It predicts price rises.
>> VaR marks the edge of the tail; ES measures the size of what lies beyond it.

## 3
**Historical VaR by hand.** A bank has 500 days of profit and loss on a portfolio. It sorts the losses. For a 99% one-day VaR it wants the loss that is exceeded on only 1% of days: 5 days in 500. So five days are worse than the VaR, and the VaR is the sixth-worst loss. Suppose the six worst losses (in £ millions) are 4.1, 3.6, 3.2, 3.0, 2.8 and 2.7.

- **99% VaR** $= £2.7$m.
- **Expected shortfall** (average of the five worse days) $= (4.1 + 3.6 + 3.2 + 3.0 + 2.8)/5 = 16.7/5 = £3.34$m.

**Parametric VaR.** If daily returns are roughly normal with zero mean, a portfolio of £100m with daily volatility 1% has a daily standard deviation of £1m. For 99% confidence the normal multiplier is about 2.326:

$$\text{VaR}_{99\%,\,1\text{ day}} \approx 2.326 \times £1\text{m} = £2.33\text{m}$$

Over 10 days, assuming independent days, scale by $\sqrt{10} \approx 3.162$: $2.326 \times 3.162 \times 1 \approx £7.36$m.

**Why the normal assumption is risky.** Real returns have fatter tails than a normal curve: big moves happen more often than the bell curve says, and bad days cluster in time. A normal-based VaR can understate the tail.

**Backtesting by hand.** A 99% VaR should be broken about 1 day in 100, so about 2.5 times in 250 trading days. The Basel regulators' "traffic light" rule for banks counts the breaks in the last 250 days: 0 to 4 is green, 5 to 9 is yellow (extra capital), 10 or more is red.

?? A 99% one-day VaR is tested over 250 trading days. About how many breaks would you expect if the model is right?
- 0
- *About 2 or 3, since 1% of 250 is 2.5
- About 25
- Exactly 1
>> A 99% VaR should be exceeded on about 1% of days, and 1% of 250 is 2.5.

## 4
```python
import numpy as np
from scipy.stats import norm

returns = np.log(prices).diff().dropna().values          # daily log returns
pnl = portfolio_value * returns

# Historical VaR and ES at 99%
q = np.quantile(pnl, 0.01)
var_hist = -q
es_hist = -pnl[pnl <= q].mean()

# Parametric (normal) VaR
mu, sigma = pnl.mean(), pnl.std(ddof=1)
var_norm = -(mu + norm.ppf(0.01) * sigma)

# Monte Carlo VaR with a covariance matrix for many assets
L = np.linalg.cholesky(cov)                              # cov: daily covariance of asset returns
sims = (np.random.randn(100_000, n_assets) @ L.T + mean_vec) @ positions
var_mc = -np.quantile(sims, 0.01)
```

**Choices and trade-offs.**

| Method | Strength | Weakness |
|---|---|---|
| Historical simulation | No distribution assumed, easy to explain | Only as good as the window; slow to react |
| Parametric (normal) | Fast, simple | Understates fat tails, poor for options |
| Monte Carlo | Handles options and complex positions | Needs a good model and much computing |
| Filtered or volatility-weighted history | Reacts quickly when markets turn volatile | More modelling choices |

- **Volatility models**: GARCH and similar models let volatility rise and fall over time, so risk estimates respond to today's market ([[time-series]]).
- **Window length**: a short window reacts fast but is noisy; a long one is steady but slow.
- **Backtests**: Kupiec's test (1995) checks whether the number of breaks matches the stated probability, and Christoffersen's (1998) test also checks that breaks do not cluster.
- **Stress tests**: scenarios are chosen from past crises and from invented but plausible shocks. Reverse stress testing asks what it would take to break the bank.
- **Regulation**: market-risk capital rules moved from VaR towards expected shortfall in the Basel review of the trading book, known as FRTB.
- **Model governance**: every model needs validation and monitoring ([[model-risk]]).

**Machine learning in trading.** The main danger is **backtest overfitting**: try enough strategies on the same history and one will look brilliant by luck ([[overfitting]]). Practitioners use out-of-sample tests, walk-forward testing, realistic trading costs and corrections for the number of strategies tried.

?? Why does a bank's VaR model need backtesting?
- To make it run faster.
- *To check that the predicted loss level is exceeded about as often as the model claims.
- To remove the need for data.
- To choose which shares to buy.
>> A model that is broken far more or less often than stated is miscalibrated and cannot be trusted for limits or capital.

## 5
**Why VaR is argued over.** Artzner, Delbaen, Eber and Heath (1999) set out properties a sensible risk measure should have, including that combining portfolios should not increase risk. VaR can break that rule, while expected shortfall obeys it, which is part of why regulators moved towards expected shortfall for trading books. The 2008 crisis showed that VaR figures built on calm years had given a false sense of safety, and stress tests became central afterwards.

**Machine learning for prices.** Gu, Kelly and Xiu (2020) found that nonlinear machine-learning methods predicted stock returns better than linear ones in their US data. Bailey, Borwein, López de Prado and Zhu (2014) showed how easily backtests that try many variants overstate performance, and proposed ways to estimate the probability that a result is just overfitting. López de Prado (2018) collected methods for financial machine learning, such as careful cross-validation for data that depends on time.

**Markets change.** Prices are shaped by people reacting to each other, so a pattern that works can vanish once many traders use it. Models fitted to the past can fail at exactly the moment they are needed, as in the August 2007 "quant quake", when many similar funds lost money together after unwinding the same kinds of positions. Deep learning on prices struggles with low signal and high noise, and with rare events with little data ([[drift]], [[time-series]]).

**Newer directions.** Deep hedging, which learns hedging strategies with neural networks that account for costs; generative models that produce realistic market scenarios; reinforcement learning for trade execution; and language models that read news and filings.

**Systemic risk.** If many firms use similar risk models, they may sell the same assets at the same time in a crisis, so the models themselves can add to the shock they measure.

Open: risk measures that hold up in rare crises, ways to test models when events are rare and data is limited, and how to tell a real edge from a lucky backtest.

?? What problem do Bailey and colleagues (2014) highlight about backtests?
- They run too slowly.
- *Trying many strategy variants on the same history makes some look good by luck, so results are overstated.
- They cannot use daily data.
- They only work on bonds.
>> With enough tries, chance alone produces impressive past performance, so the number of trials must be accounted for.

@@ survival-analysis
say: Survival analysis models how long until an event such as churn, default or failure, and it handles the cases where the event has not happened yet by using what is known about them instead of throwing them away.
mixup: A customer who has not left yet is not a customer who will never leave. Treating the unfinished cases as survivors, or dropping them, gives the wrong answer, which is why survival analysis has a special idea called censoring.
real: Edward Kaplan and Paul Meier published their method for estimating survival from incomplete observations in 1958, in the Journal of the American Statistical Association. It let researchers use patients who were still alive, or who left a study early, instead of discarding them. David Cox's 1972 paper introduced a regression model for how factors such as age or treatment change the risk over time; it is among the most cited papers in statistics and is still the standard starting point.

## 1
You start a new club and track how long each member stays. After six months, some members have left. Others are still coming. How long does a typical member stay?

You cannot just average the time of those who left, because that leaves out the loyal ones, who are still there. You also cannot say "those still coming will stay forever". The truth is somewhere in between. For members who have been in for six months and have not left, you know one useful fact: they stayed *at least* six months.

**Survival analysis** is a way to use that half-knowledge properly. It lets you estimate how long things last, and how risky each moment is, even when many cases are still unfinished. It was first built for medicine, to study how long patients live after treatment, which is why the words "survival" and "death" appear. But it works for anything with a clock: a customer who might leave, a borrower who might default, a machine that might break.

?? Why can you not simply average the time that members stayed, using only those who have left?
- Members never leave.
- *It ignores the members still there, who tend to be the longest-staying, so the average comes out too short.
- Averages cannot be calculated.
- The club has too few members.
>> Leaving out unfinished cases biases the result towards short times.

## 2
**Survival analysis** (also called time-to-event analysis) models the time until something happens.

**Key words.**

- **Event**: the thing you are waiting for: churn, default, death, a claim, a breakdown.
- **Censoring**: for some cases the event has not happened by the time you stop watching, or you lost track of them. You know only that they lasted at least this long. This is called **right-censoring**, and it is the heart of the subject.
- **Survival function** $S(t)$: the chance of lasting beyond time $t$.
- **Hazard** $h(t)$: the instantaneous risk of the event at time $t$, given you have lasted until $t$.

**Where you meet it.** Doctors compare treatments by survival curves. Insurers study lifetimes and the time to a claim. Banks study time to default or early repayment. Engineers study how long parts last. Subscription firms study how long customers stay ([[customer-analytics]]).

**What it is not.** It is not [[time-series|time-series forecasting]]. A forecast predicts a value over time, such as next week's sales. Survival analysis predicts how long until one event happens to each individual. It is also not ordinary [[classification]] ("will they leave in the next year, yes or no?"), which needs a fixed window and does not use the unfinished cases well.

**How to think about it.** Each case is a clock that is either stopped by the event or still running when you stop watching. Ordinary [[regression]] needs a finished number for every case. Survival analysis uses a case's partial information fairly. The Cox model, its workhorse, is a regression on the *risk* of the event rather than on a value. When asked "when will this customer leave?", it is the right tool, and it supports questions about credit as well as churn ([[credit-scoring]]).

?? What does "censored" mean in survival analysis?
- The data has been edited by a regulator.
- *The event has not happened yet when observation ends, so we know only that the case lasted at least that long.
- The case was deleted.
- The event happened twice.
>> Censored cases carry real information: they survived at least until they were last seen.

## 3
**Kaplan-Meier by hand.** Eight customers are watched. For each, the month they left (event = 1) or the month they were last seen still active (event = 0, censored):

| Customer | Month | Left? |
|---|---|---|
| A | 2 | yes |
| B | 3 | yes |
| C | 4 | no (censored) |
| D | 5 | yes |
| E | 6 | no (censored) |
| F | 7 | yes |
| G | 8 | no (censored) |
| H | 9 | no (censored) |

At each month when someone leaves, multiply the running survival by (1 − leavers / number still at risk). Only people still being watched count as "at risk".

| Month | At risk | Left | Step | Survival $S(t)$ |
|---|---|---|---|---|
| 2 | 8 | 1 | 7/8 | 0.875 |
| 3 | 7 | 1 | 6/7 | 0.750 |
| 5 | 5 | 1 | 4/5 | 0.600 |
| 7 | 3 | 1 | 2/3 | 0.400 |

(Customer C, who was last seen at month 4, is at risk at months 2 and 3 but not afterwards. At month 5 there are five people at risk: D to H.)

So the estimated chance of lasting past month 7 is 40%. Compare two wrong shortcuts: counting censored customers as survivors gives $4$ of $8$ left, so "50% survive"; dropping them and keeping only the four who left says nobody survives. Kaplan-Meier uses each case for exactly as long as it was watched.

**The Cox model.** It says each person's hazard is a baseline hazard, shared by everyone, multiplied by a factor that depends on their features:

$$h(t \mid x) = h_0(t)\, e^{\beta x}$$

If a coefficient $\beta = 0.405$ for "contacted support three or more times", the hazard ratio is $e^{0.405} \approx 1.5$: at any moment, such customers are about 50% more likely to leave than similar ones. The model estimates the $\beta$ without having to fix the shape of $h_0(t)$.

?? In the table, why is there only 3 at risk at month 7?
- Three customers joined late.
- *Customers A, B, C, D and E have already left or been last seen, so only F, G and H are still being watched.
- The model removed some at random.
- Month 7 had fewer customers by design.
>> The risk set at any time contains only people observed at least until that time.

## 4
```python
import pandas as pd
from lifelines import KaplanMeierFitter, CoxPHFitter

kmf = KaplanMeierFitter()
kmf.fit(durations=df["months"], event_observed=df["churned"])
kmf.plot_survival_function()                  # step curve with confidence band

cph = CoxPHFitter(penalizer=0.1)              # a little regularisation helps with many features
cols = ["months", "churned", "plan", "support_calls", "age"]
fit_df = pd.get_dummies(df[cols], columns=["plan"], drop_first=True, dtype=float)  # the model needs numbers
cph.fit(fit_df, duration_col="months", event_col="churned")
cph.print_summary()                           # coefficients, hazard ratios, p-values
cph.check_assumptions(fit_df, p_value_threshold=0.01)   # on the same frame used to fit
```

Libraries: `lifelines` and `scikit-survival` in Python, `survival` in R.

**Practical points.**

- **Data layout**: one row per customer with a start date, an end date or last-seen date, and a flag for event or censored. Define the clock start carefully, for example account opening.
- **Proportional hazards**: the Cox model assumes the ratio between two customers' hazards stays constant over time. Check it with residual plots or tests; if it fails, stratify by the variable or use time-varying effects.
- **Time-varying features**: usage changes over time, and Cox models allow features that update (store data in "long" format).
- **Competing risks**: a loan can default, be repaid early or be sold; each is a different event that stops the clock. Use cause-specific hazards or the Fine-Gray model (1999).
- **Informative censoring**: if customers drop out of view because they are about to leave (for example, they stop logging in but have not formally cancelled), the censoring is not neutral and the results lean optimistic.
- **Evaluation**: use the concordance index (does the model rank who leaves first correctly?), time-dependent AUC, and calibration at fixed times. A time-dependent Brier score checks the probabilities themselves ([[calibration]], [[metrics]]).
- **Machine-learning versions**: random survival forests and gradient-boosted survival models handle many features and nonlinear effects ([[random-forests]], [[boosting]]).

In finance, lifetime default probabilities feed expected-loss rules such as the IFRS 9 accounting standard, which asks lenders to estimate losses over the remaining life of a loan once its credit risk has risen markedly.

?? Why would a bank use a competing-risks model for loans?
- Because loans compete with each other for customers.
- *A loan can end in several ways, such as default or early repayment, and each stops the clock for the other.
- To make the model simpler.
- Because defaults never happen.
>> Treating early repayment as ordinary censoring would hide that it removes the loan from the risk of default.

## 5
**From statistics to deep learning.** Ishwaran and colleagues (2008) introduced random survival forests, which grow trees that split by differences in survival and average them. Katzman and colleagues (2018) proposed DeepSurv, a neural network that replaces the linear part of the Cox model with a learned function. Lee, Zame, Yoon and van der Schaar (2018) proposed DeepHit, which predicts the whole distribution of event times directly and handles competing risks without assuming proportional hazards. Gensheimer and Narasimhan (2019) built a simpler neural method that predicts survival in set time intervals and works with large data. Whether these beat a well-tuned Cox model on ordinary tabular data is argued: gains are often modest.

**Honest evaluation.** Metrics such as the concordance index only judge ranking, not whether the predicted probabilities are right, and comparisons depend on how censoring is handled. Calibration and time-dependent measures are used more, but practices vary.

**Causal questions.** Survival analysis can be used to ask whether a treatment, an offer or a policy changes the time to an event, which needs careful design as the groups must be comparable ([[ab-test]], [[causality]]). Informative censoring, hidden causes and time-varying confounding are hard problems.

**Many events and long horizons.** Customers and patients can have repeat events, changing states (active, dormant, left) and long gaps in data. Multi-state and recurrent-event models cover these, with much less software and fewer benchmarks than the basic case.

**Links to language and sequences.** Event histories are sequences, and researchers have started using transformers on electronic records and customer logs to predict time to event.

Open: models that stay calibrated across time and groups, fair evaluation when censoring is related to the outcome, and combining flexible machine learning with reliable uncertainty for each prediction.

?? What does DeepHit (Lee and colleagues, 2018) do differently from the Cox model?
- It removes the event from the data.
- *It predicts the distribution of event times directly, without assuming proportional hazards, and can handle competing risks.
- It only works with no censoring.
- It uses a fixed baseline hazard.
>> It is a neural network that outputs the probability of each event at each time, so no hazard shape is imposed.
